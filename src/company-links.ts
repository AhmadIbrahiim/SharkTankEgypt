// Directory entries link straight to the current language. External links retain the reviewed redirect.
export type Destination = {startup?:{id:string; name:{en:string; ar:string}}; host?:string};
export type Company = Destination & {slug: string; name: string; place?: number};

export const gameApi = () => ['localhost', '127.0.0.1'].includes(location.hostname)
  ? 'http://127.0.0.1:8787/' : 'https://api.shark-tank-egypt.directory/';

export function companyLink(company: Company, from: string) {
  const link = document.createElement('a');
  const ar = document.documentElement.lang === 'ar';
  const startup = company.startup;
  link.href = startup ? (ar ? '/' : '/en/') + encodeURIComponent(startup.id) + '/' : `${gameApi()}go/${encodeURIComponent(company.slug)}?from=${from}`;
  link.rel = startup ? 'noopener' : 'ugc nofollow noopener noreferrer';
  link.target = '_blank';
  const name = document.createElement('bdi');
  name.textContent = startup ? startup.name[ar ? 'ar' : 'en'] : company.host || company.name;
  link.append(name);
  return link;
}

// This week's companies in the top 10, for the homepage and the game's start screen.
export async function topCompanies(): Promise<Company[]> {
  try {
    const response = await fetch(gameApi() + 'strip', {signal: AbortSignal.timeout(8000)});
    if (!response.ok) return [];
    const body = await response.json();
    return Array.isArray(body?.companies) ? body.companies.filter((c: Company) => c && c.slug && c.name) : [];
  } catch { return []; }
}

// Fills a list with numbered company chips and reports whether there was anything to show.
export function fillStrip(list: HTMLElement, companies: Company[], from: string, fmt: Intl.NumberFormat) {
  list.replaceChildren(...companies.map(company => {
    const item = document.createElement('li');
    const link = companyLink(company, from);
    if (company.place) {
      const place = document.createElement('b');
      place.dir = 'ltr';
      place.textContent = '#' + fmt.format(company.place);
      link.prepend(place);
    }
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    link.append(arrow);
    item.append(link);
    return item;
  }));
  return companies.length > 0;
}
