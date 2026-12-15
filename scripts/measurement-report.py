"""Aggregate one authorized reporting period locally. No network, accounts or raw rows."""
import argparse
import csv
import json
import math
import re
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
EVENTS = {
    'converter_success', 'birthday_success', 'calendar_navigation', 'verified_festival_open',
    'share_intent', 'download_complete', 'download_handoff', 'widget_copy', 'search_selection', 'pwa_install',
}
with (ROOT / 'docs/v2/ROUTE_INVENTORY.csv').open(encoding='utf-8') as inventory:
    PATHS = {urlsplit(row['path']).path for row in csv.DictReader(inventory)
             if row['local_http'] == '200' and row['page_type'] != 'error'}


def rows(path, required):
    with path.open(encoding='utf-8-sig', newline='') as source:
        reader = csv.DictReader(line for line in source if line.strip() and not line.startswith('#'))
        if not required.issubset(reader.fieldnames or []):
            raise ValueError
        for row in reader:
            if None in row:
                raise ValueError
            yield row


def count(cell):
    if not re.fullmatch(r'[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+', cell.strip()):
        raise ValueError
    return int(cell.strip().replace(',', ''))


def public_path(value):
    url = urlsplit(value.strip())
    if url.netloc and url.netloc != 'bongoponji.com':
        return None
    return url.path if url.path in PATHS else None


def search(path):
    totals = defaultdict(lambda: [0, 0, 0.0, 0])
    for row in rows(path, {'Top pages', 'Clicks', 'Impressions'}):
        page = public_path(row['Top pages'])
        if not page:
            continue
        clicks, impressions = count(row['Clicks']), count(row['Impressions'])
        data = totals[page]
        data[0] += clicks
        data[1] += impressions
        position = row.get('Position', '').strip()
        if position not in ('', '-', '—'):
            rank = float(position)
            if not math.isfinite(rank) or rank <= 0:
                raise ValueError
            data[2] += rank * impressions
            data[3] += impressions
    result = []
    for page, (clicks, impressions, weighted, known) in totals.items():
        result.append(dict(path=page, clicks=clicks, impressions=impressions,
                           ctr_percent=round(100 * clicks / impressions, 2) if impressions else None,
                           position=round(weighted / known, 2) if known and known == impressions else None))
    return sorted(result, key=lambda row: (-row['clicks'], -row['impressions'], row['path']))[:10]


def landings(path):
    sessions = Counter()
    for row in rows(path, {'Sessions'}):
        page = public_path(row.get('Landing page') or row.get('Landing page + query string') or '')
        if 'Landing page' not in row and 'Landing page + query string' not in row:
            raise ValueError
        if page:
            sessions[page] += count(row['Sessions'])
    return [dict(path=page, sessions=total) for page, total in sessions.most_common(10)]


def events(path):
    counts = Counter()
    for row in rows(path, {'Event name', 'Event count'}):
        name = row['Event name']
        if name in EVENTS:
            counts[name] += count(row['Event count'])
    return dict(counts)


def returning(path):
    # Returning users cannot be summed across days or overlapping segments.
    total, = rows(path, {'Returning users'})
    return count(total['Returning users'])


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    sources = {'search': search, 'landings': landings, 'events': events, 'returning': returning}
    for source in sources:
        parser.add_argument('--' + source, type=Path, metavar='CSV')
    args = vars(parser.parse_args())
    if not any(args.values()):
        parser.error('Provide at least one authorized CSV.')
    report = {}
    for source, path in args.items():
        if path:
            try:
                report[source] = sources[source](path)
            except (OSError, ValueError, AttributeError, csv.Error):
                parser.error(f'Invalid {source} export. Check the headers, numeric formats and period.')
    print(json.dumps(report, indent=2, sort_keys=True))
