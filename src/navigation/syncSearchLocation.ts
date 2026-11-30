import type { Store } from 'redux';
import { abortPageRequests } from '@/api';
import { loadFavorites } from '@/app/tasks/loadFavorites';
import { loadShows } from '@/app/tasks/loadShows';
import type { RootState } from '@/store';
import type { SearchLocation } from '@/store/search/types';
import { selectIsSignedIn } from '@/store/session/selectors';
import { getSearchUrl, readSearchLocation } from './searchUrl';

type SearchStore = Pick<Store<RootState>, 'getState' | 'subscribe'>;
type Browser = Pick<
  Window,
  'location' | 'history' | 'addEventListener' | 'removeEventListener'
>;

export const syncSearchLocation = (
  store: SearchStore,
  browser: Browser = window,
) => {
  let previous = store.getState().search;
  let restoring = false;
  let editing = false;

  const write = (mode: 'push' | 'replace') => {
    const href = getSearchUrl(browser.location.href, store.getState().search);

    if (href === browser.location.href) return;

    if (mode === 'push') {
      browser.history.pushState(null, '', href);
      return;
    }

    browser.history.replaceState(browser.history.state, '', href);
  };

  const restore = () => {
    restoring = true;

    try {
      const requested = readSearchLocation(browser.location.search);
      const location: SearchLocation =
        requested.mode === 'favorites' && !selectIsSignedIn(store.getState())
          ? { ...requested, mode: 'search', selectedGenre: null, page: 1 }
          : requested;
      const load = location.mode === 'favorites' ? loadFavorites : loadShows;

      load(location);

      write('replace');
    } finally {
      restoring = false;
    }
  };

  const unsubscribe = store.subscribe(() => {
    const current = store.getState().search;

    if (current === previous) return;

    const changed =
      current.mode !== previous.mode ||
      current.query !== previous.query ||
      current.selectedGenre !== previous.selectedGenre ||
      current.page !== previous.page;
    const queryChanged = current.query !== previous.query;
    const inputChanged =
      queryChanged &&
      current.mode === previous.mode &&
      current.selectedGenre === previous.selectedGenre &&
      current.page === previous.page &&
      current.status === previous.status &&
      current.result === previous.result;
    const requestCompleted =
      previous.status === 'loading' && current.status === 'success';
    const selectionRestored =
      previous.status === 'error' &&
      current.status === 'error' &&
      (current.page !== previous.page ||
        current.selectedGenre !== previous.selectedGenre);

    let mode: 'push' | 'replace' = 'push';

    if (
      restoring ||
      requestCompleted ||
      selectionRestored ||
      (queryChanged && (editing || previous.status === 'loading')) ||
      (editing &&
        current.mode === previous.mode &&
        current.status === 'loading')
    ) {
      mode = 'replace';
    }

    editing = inputChanged && !restoring;
    previous = current;

    if (changed) write(mode);
  });

  restore();
  browser.addEventListener('popstate', restore);

  return () => {
    unsubscribe();
    browser.removeEventListener('popstate', restore);
    abortPageRequests();
  };
};
