import { type ChangeEvent, useEffect, useId, useRef } from 'react';
import { abortPageRequests } from '@/api';
import { loadShows } from '@/app/tasks/loadShows';
import { useDebounce } from '@/hooks/useDebounce';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  selectIsLoading,
  selectMode,
  selectQuery,
  selectRequestedPage,
  selectSelectedGenre,
} from '@/store/search/selectors';
import { searchQuerySet } from '@/store/search/slice';
import type { SearchLocation } from '@/store/search/types';

export const usePresenter = () => {
  const dispatch = useAppDispatch();
  const value = useAppSelector(selectQuery);
  const isLoading = useAppSelector(selectIsLoading);
  const mode = useAppSelector(selectMode);
  const selectedGenre = useAppSelector(selectSelectedGenre);
  const page = useAppSelector(selectRequestedPage);

  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const pending = useRef<SearchLocation | null>(null);

  const { debounce, cancel } = useDebounce((query: string) => {
    pending.current = null;

    return loadShows({ query });
  }, 350);

  useEffect(() => {
    const current = pending.current;

    if (
      current &&
      (current.query !== value ||
        current.mode !== mode ||
        current.selectedGenre !== selectedGenre ||
        current.page !== page)
    ) {
      cancel();
      pending.current = null;
    }
  }, [cancel, value, mode, selectedGenre, page]);

  const changeQuery = (query: string) => {
    dispatch(searchQuerySet(query));

    abortPageRequests();

    if (!query.trim()) {
      cancel();
      pending.current = null;

      return loadShows({ query });
    }

    pending.current = { query, mode, selectedGenre, page };

    return debounce(query);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) =>
    changeQuery(event.currentTarget.value);

  const handleClear = () => {
    const search = changeQuery('');

    inputRef.current?.focus();

    return search;
  };

  return {
    id,
    inputRef,
    value,
    isLoading,
    showClear: value.length > 0,
    handleChange,
    handleClear,
  };
};
