import { dayNumber, isoDay } from './dates';

export type Period = 'all' | 'day' | 'week' | 'month';
export function discoveryRange(period: Period, date: string) {
  if (period === 'all') return null;
  const day = dayNumber(date);
  if (period === 'week') {
    const monday = day - (new Date(date).getUTCDay() + 6) % 7;
    return { from: isoDay(monday), to: isoDay(monday + 6) };
  }
  if (period === 'month') {
    const end = new Date(date);
    end.setUTCMonth(end.getUTCMonth() + 1, 0);
    return { from: date.slice(0, 7) + '-01', to: end.toISOString().slice(0, 10) };
  }
  return { from: date, to: date };
}
