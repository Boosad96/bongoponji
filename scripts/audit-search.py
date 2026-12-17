"""Compare local Pages packages to the protected inventory, without JS or external requests."""
import argparse
import csv
import http.client
import re
from collections import defaultdict
from functools import lru_cache
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote
from xml.etree import ElementTree

APEX = 'https://bongoponji.com'
DOCS = Path(__file__).resolve().parents[1] / 'docs/v2'


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.links, self.ids, self.meta, self.alternates = set(), set(), {}, {}
        self.assets = set()
        self.canonical = ''
        self.analytics = self.headings = 0
        # HTMLParser reads an unescaped &region= as a registered sign.
        self.feed(re.sub(r'&(?=[A-Za-z0-9_]+=)', '&amp;', html))

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if 'id' in attrs:
            self.ids.add(attrs['id'])
        if tag == 'a' and 'href' in attrs:
            self.links.add(attrs['href'])
        if tag in ('script', 'img') and attrs.get('src'):
            self.assets.add(attrs['src'])
        if tag == 'link' and attrs.get('rel') in ('preload', 'stylesheet', 'modulepreload', 'icon', 'manifest', 'apple-touch-icon'):
            self.assets.add(attrs['href'])
        if tag == 'meta':
            self.meta[attrs.get('name') or attrs.get('property')] = attrs.get('content')
        if tag == 'link' and attrs.get('rel') == 'canonical':
            self.canonical = attrs['href']
        if tag == 'link' and 'hreflang' in attrs:
            self.alternates[attrs['hreflang']] = attrs['href']
        # The single production loader is inserted only after browser host/frame checks.
        if tag == 'meta' and attrs.get('name') == 'bongoponji-measurement' and attrs.get('content') == 'public':
            assert attrs.get('data-ga4') == 'G-WYKF4P7K3L'
            self.analytics += 1
        if tag == 'script' and 'googletagmanager.com' in attrs.get('src', ''):
            self.analytics += 1
        if tag == 'h1':
            self.headings += 1


@lru_cache(maxsize=None)
def fetch(port, path):
    connection = http.client.HTTPConnection('127.0.0.1', port, timeout=20)
    try:
        connection.request('GET', path)
        response = connection.getresponse()
        body = response.read()
        page = Page(body.decode()) if 'text/html' in response.getheader('Content-Type', '') else Page('')
        page.asset = bool(body) and 'text/html' not in response.getheader('Content-Type', '')
        page.status = response.status
        page.location = response.getheader('Location', '').removeprefix(f'http://127.0.0.1:{port}')
        page.robots = page.meta.get('robots') or response.getheader('X-Robots-Tag', '')
        page.body = body if path in ('/sitemap.xml', '/robots.txt') else None
        return page
    finally:
        connection.close()


def check(port, preview, rows):
    sitemap = fetch(port, '/sitemap.xml')
    robots = fetch(port, '/robots.txt')
    assert sitemap.status == robots.status == 200
    expected = set() if preview else {path for path, row in rows.items() if row['in_sitemap'] == 'true'}
    locations = [node.text for node in ElementTree.fromstring(sitemap.body).iterfind('.//{*}loc')]
    assert sorted(locations) == sorted(APEX + path for path in expected), 'Sitemap drift'
    assert robots.body.decode() == ('User-agent: *\nDisallow: /\n' if preview else
                                    f'User-agent: *\nAllow: /\nSitemap: {APEX}/sitemap.xml\n')
    incoming, outgoing = defaultdict(set), defaultdict(set)
    targets, assets = set(), set()
    for path, row in rows.items():
        page = fetch(port, path)
        status = row['preview_http' if preview else 'local_http']
        canonical = row['preview_canonical' if preview else 'canonical']
        directive = row['preview_robots' if preview else 'robots']
        actual = (str(page.status), page.location, page.canonical, page.robots)
        assert actual == (status, row['location'], canonical, directive), (path, actual, row['location'], canonical, directive)
        private = path in ('/tools/date-converter/', '/tools/age-calculator/', '/tools/bengali-birthday/')
        assert page.analytics == (0 if preview or private else int(row['ga4_loaders'])), path
        if path in expected:
            assert page.status == 200 and page.canonical == APEX + path and page.robots == 'index,follow,max-image-preview:large', path
            assert page.headings == 1 and page.meta.get('description'), path
            assert page.meta['og:url'] == page.canonical, path
            assert page.alternates == {'bn': page.canonical, 'x-default': page.canonical}, path
        if row['render'] == 'probe' or page.status != 200:
            continue
        for href in page.assets | {page.meta.get('og:image'), page.meta.get('twitter:image')}:
            if not href:
                continue
            url = urlsplit(urljoin(APEX + path, href))
            if url.hostname == 'bongoponji.com':
                target = url.path + ('?' + url.query if url.query else '')
                resource = fetch(port, target)
                assert resource.status == 200 and resource.asset, (path, href, resource.status)
                assets.add(target)
        for href in page.links:
            url = urlsplit(urljoin(APEX + path, href))
            if url.hostname != 'bongoponji.com':
                continue
            subscription = path == '/widgets/' and href in {
                'webcal://bongoponji.com/panjika/kolkata.ics',
                'webcal://bongoponji.com/holidays/west-bengal.ics',
            }
            assert url.scheme == 'https' or subscription, href
            target = url.path + ('?' + url.query if url.query else '')
            linked = fetch(port, target)
            assert linked.status == 200, (path, href, linked.status)
            if url.fragment:
                assert unquote(url.fragment) in linked.ids, (path, href, 'missing fragment')
            targets.add(target)
            if target != path:
                outgoing[path].add(target)
                if path in expected:
                    incoming[target].add(path)
    print('preview' if preview else 'apex', len(rows), 'inventory rows,', len(expected),
          'sitemap entries,', len(targets), 'distinct internal targets,', len(assets), 'local assets')
    return [(path, len(incoming[path]), len(outgoing[path]), len(outgoing[path] & expected))
            for path in sorted(expected)]


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--preview', type=int, required=True, help='local no-origin Pages port')
    parser.add_argument('--apex', type=int, required=True, help='local production-origin Pages port')
    parser.add_argument('--report', type=Path)
    args = parser.parse_args()
    with (DOCS / 'ROUTE_INVENTORY.csv').open(encoding='utf-8') as source:
        baseline = {row['path']: row for row in csv.DictReader(source)}
    check(args.preview, True, baseline)
    report = check(args.apex, False, baseline)
    orphans = [row[0] for row in report if not row[1]]
    assert not orphans, orphans
    if args.report:
        with args.report.open('w', encoding='utf-8', newline='') as output:
            writer = csv.writer(output, lineterminator='\n')
            writer.writerow(['path', 'eligible_inbound_pages', 'outbound_targets', 'eligible_outbound_pages'])
            writer.writerows(report)
