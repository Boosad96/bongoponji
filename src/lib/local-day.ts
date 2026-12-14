import { localDate } from './dates';

// Kolkata and Dhaka have no seasonal clock changes. Recheck after a suspended tab
// resumes as well as at the next local midnight.
export function watchLocalDay(zone: string, change: (day: string) => void) {
  const clock = new Intl.DateTimeFormat('en-GB', { timeZone: zone, timeStyle: 'medium', hourCycle: 'h23' });
  let timer: number;
  let previous = '';
  function check() {
    window.clearTimeout(timer);
    const now = new Date();
    const day = localDate(now, zone);
    if (previous !== day) change(day);
    previous = day;
    const [hours, minutes, seconds] = clock.format(now).split(':').map(Number);
    const remaining = 86400 - hours * 3600 - minutes * 60 - seconds;
    timer = window.setTimeout(check, remaining * 1000 - now.getMilliseconds());
  }
  window.addEventListener('pageshow', check);
  document.addEventListener('visibilitychange', check);
  check();
}
