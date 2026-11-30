import type { SearchStatusProps } from '@/app/Content/SearchStatus/types';
import { useAppSelector } from '@/store/hooks';
import {
  selectHasResults,
  selectIsActive,
  selectStatus,
} from '@/store/search/selectors';
import type { SearchStatus } from '@/store/search/types';

const getSearchStatus = (
  status: SearchStatus,
  hasResults: boolean,
): SearchStatusProps | null => {
  if (status === 'error') return { kind: 'error' };
  if (status === 'loading' && !hasResults) return { kind: 'loading' };
  if (status === 'success' && !hasResults) return { kind: 'empty' };

  return null;
};

export const usePresenter = () => {
  const isActive = useAppSelector(selectIsActive);
  const status = useAppSelector(selectStatus);
  const showResults = useAppSelector(selectHasResults);

  return {
    isActive,
    isLoading: status === 'loading',
    showResults,
    searchStatus: getSearchStatus(status, showResults),
  };
};
