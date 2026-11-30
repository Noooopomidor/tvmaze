import type { SearchLocation } from '@/store/search/types';

const parsePage = (value: string | null) => {
  if (!value || !/^\d+$/.test(value)) return 1;

  const page = Number(value);

  return Number.isSafeInteger(page) && page > 0 ? page : 1;
};

export const readSearchLocation = (search: string): SearchLocation => {
  const params = new URLSearchParams(search);
  const query = params.get('q')?.trim() ?? '';
  const mode = params.get('view') === 'favorites' ? 'favorites' : 'search';

  if (mode === 'search' && !query) {
    return { mode, query: '', selectedGenre: null, page: 1 };
  }

  return {
    mode,
    query,
    selectedGenre: params.get('genre')?.trim() || null,
    page: parsePage(params.get('page')),
  };
};

export const getSearchUrl = (href: string, selection: SearchLocation) => {
  const url = new URL(href);

  for (const key of ['q', 'genre', 'page', 'view'])
    url.searchParams.delete(key);

  const query = selection.query.trim();

  if (query) url.searchParams.set('q', query);
  if (selection.mode === 'favorites') url.searchParams.set('view', 'favorites');

  if (selection.mode === 'favorites' || query) {
    if (selection.selectedGenre)
      url.searchParams.set('genre', selection.selectedGenre);

    if (Number.isSafeInteger(selection.page) && selection.page > 1) {
      url.searchParams.set('page', String(selection.page));
    }
  }

  return url.href;
};
