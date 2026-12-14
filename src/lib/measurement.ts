// Never accept form values, search terms, URLs, filenames or free-form parameters.
const events = [
  'converter_success', 'birthday_success', 'calendar_navigation', 'verified_festival_open',
  'share_intent', 'download_complete', 'download_handoff', 'widget_copy',
  'search_selection', 'pwa_install',
] as const;
type EventName = typeof events[number];
type Tag = (...args: unknown[]) => void;
const key = 'bongoponji-utility-events';
const recent = new Map<EventName, number>();
let enabled = false;
let send: ((name: EventName) => void) | undefined;

function optedOut() {
  return navigator.doNotTrack === '1' || ('globalPrivacyControl' in navigator && navigator.globalPrivacyControl === true);
}

// Personal tools never load the tag. Drop unsent events after 30 minutes or tab close.
function pending(): [EventName, number][] {
  let rows: unknown;
  try { rows = JSON.parse(sessionStorage.getItem(key) ?? '[]'); }
  catch { return []; }
  const now = Date.now();
  if (!Array.isArray(rows)) return [];
  return rows.slice(-20).filter(row => Array.isArray(row) && events.includes(row[0]) &&
    Number.isSafeInteger(row[1]) && row[1] <= now && now - row[1] < 1800000);
}

export function measure(name: EventName) {
  if (!enabled || !events.includes(name) || optedOut()) return;
  const now = performance.now();
  if (now - (recent.get(name) ?? -Infinity) < 1000) return;
  recent.set(name, now);
  try {
    if (send) send(name);
    else sessionStorage.setItem(key, JSON.stringify([...pending().slice(-19), [name, Date.now()]]));
  } catch { /* Measurement failure must never block the utility. */ }
}

export function startMeasurement() {
  const browser = window as Window & { dataLayer?: unknown[]; gtag?: Tag };
  const config = document.querySelector<HTMLMetaElement>('meta[name=bongoponji-measurement]');
  if (enabled || !config || location.origin !== 'https://bongoponji.com' ||
      window.self !== window.top || location.pathname.startsWith('/widgets/embed')) return;
  const { ga4, page, verifiedFestival } = config.dataset;
  if (optedOut() || (ga4 && Reflect.get(window, 'ga-disable-' + ga4))) {
    try { sessionStorage.removeItem(key); } catch {}
    return;
  }
  if (config.content === 'public') {
    if (!ga4 || !page || browser.gtag || document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) return;
    browser.dataLayer ??= [];
    // Google tag processes arguments objects queued before its async script loads.
    const tag: Tag = function () { browser.dataLayer!.push(arguments); };
    browser.gtag = tag;
    let referrer = '';
    try { referrer = new URL(document.referrer).origin + '/'; } catch {}
    tag('js', new Date());
    tag('config', ga4, { page_location: location.origin + page, page_referrer: referrer });
    const loader = document.createElement('script');
    loader.async = true;
    loader.referrerPolicy = 'no-referrer';
    loader.src = 'https://www.googletagmanager.com/gtag/js?id=' + ga4;
    document.head.append(loader);
    send = name => tag('event', name, { send_to: ga4 });
    try {
      const queue = pending();
      sessionStorage.removeItem(key);
      for (const [name] of queue) send(name);
    } catch { /* Optional tab storage may be unavailable. */ }
  } else if (config.content !== 'local') return;

  enabled = true;
  if (verifiedFestival === 'true') measure('verified_festival_open');
  window.addEventListener('appinstalled', () => measure('pwa_install'), {once:true});
  document.addEventListener('click', event => {
    if (!(event.target instanceof Element) || event.defaultPrevented) return;
    const link = event.target.closest('a');
    if (link?.closest('#finder-results')) measure('search_selection');
    else if (event.target.closest('.calendar button[aria-haspopup=dialog]') ||
      (link && link.origin === location.origin && (link.closest('.month-nav') ||
        /^\/(calendar|panjika|panchang|today)\//.test(link.pathname)))) measure('calendar_navigation');
  });
  document.querySelector('.location form')?.addEventListener('submit', () => measure('calendar_navigation'));
}
