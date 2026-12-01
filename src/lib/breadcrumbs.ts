export type Crumb = { name: string; href?: string };

export function breadcrumbs(pathname: string, title: string): Crumb[] {
  const name = title.trim();
  if (!name) return [];
  const parts = pathname.split('/').filter(Boolean);
  const home: Crumb = { name: 'প্রচ্ছদ', href: '/' };
  const current: Crumb = { name };
  if (parts.length === 0) return [];
  if (parts[0] === 'calendar' && parts[1] && /^\d{4}$/.test(parts[1])) {
    const year = parts[1];
    const trail: Crumb[] = [home, { name: 'ক্যালেন্ডার', href: '/calendar/' }];
    if (parts.length > 2) trail.push({ name: yearName(year), href: `/calendar/${year}/` });
    return [...trail, current];
  }
  if (parts[0] === 'calendar' && parts[1] === 'bengali-year' && parts[2] && /^\d{4}$/.test(parts[2])) {
    const trail: Crumb[] = [home, { name: 'ক্যালেন্ডার', href: '/calendar/' }];
    if (parts.length > 3) trail.push({ name: `বাংলা সন ${toBn(parts[2])}`, href: `/calendar/bengali-year/${parts[2]}/` });
    return [...trail, current];
  }
  if (parts[0] === 'festivals' && parts.length > 1) {
    const year = parts.at(-1) ?? '';
    const trail: Crumb[] = [home, { name: 'উৎসব', href: '/festivals/' }];
    if (/^\d{4}$/.test(year) && parts.length > 2) trail.push({ name: toBn(year), href: `/festivals/${year}/` });
    return [...trail, current];
  }
  return [home, current];
}

function yearName(year: string) {
  return toBn(year);
}

function toBn(year: string) {
  return year.replace(/[0-9]/g, digit => '০১২৩৪৫৬৭৮৯'[Number(digit)]);
}
