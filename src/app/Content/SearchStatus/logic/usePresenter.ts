import type { SearchStatusProps } from '@/app/Content/SearchStatus/types';
import { loadFavorites } from '@/app/tasks/loadFavorites';
import { loadShows } from '@/app/tasks/loadShows';
import { tw } from '@/app/ui-kit/tw';
import { useAppSelector } from '@/store/hooks';
import { selectError, selectMode, selectQuery } from '@/store/search/selectors';
import { getCopy } from './utils/getCopy';

const skeletonClassName = tw(
  'aspect-2/3 max-h-96 animate-pulse rounded-2xl border border-cyan-900/50 bg-linear-to-br from-slate-900 via-violet-950/40 to-slate-900 motion-reduce:animate-none',
);

export const usePresenter = ({ kind }: SearchStatusProps) => {
  const query = useAppSelector(selectQuery);
  const error = useAppSelector(selectError);
  const mode = useAppSelector(selectMode);

  const load = mode === 'favorites' ? loadFavorites : loadShows;

  const onRetry = () => {
    load();
  };

  return {
    ...getCopy(kind, query, error, mode),
    eyebrow: mode === 'favorites' ? 'SHOWROOM / ИЗБРАННОЕ' : 'SHOWROOM / ПОИСК',
    isLoading: kind === 'loading',
    isError: kind === 'error',
    onRetry,
    skeletonClassName,
    secondarySkeletonClassName: tw(skeletonClassName, 'hidden md:block'),
    role: kind === 'error' ? ('alert' as const) : ('status' as const),
  };
};
