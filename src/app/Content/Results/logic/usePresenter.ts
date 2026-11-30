import type { ResultsProps } from '@/app/Content/Results/types';
import { useAppSelector } from '@/store/hooks';
import {
  selectMode,
  selectPreparedResults,
  selectQuery,
} from '@/store/search/selectors';

export const usePresenter = ({ isLoading }: ResultsProps) => {
  const query = useAppSelector(selectQuery);
  const mode = useAppSelector(selectMode);
  const { shows, page, pageSize, totalCount, totalResults } = useAppSelector(
    selectPreparedResults,
  );

  return {
    queryLabel: mode === 'favorites' ? 'Избранное' : `«${query.trim()}»`,
    eyebrow: mode === 'favorites' ? 'СОХРАНЁННЫЕ ИСТОРИИ' : 'РЕЗУЛЬТАТЫ ПОИСКА',
    isLoading,
    countLabel: `${totalCount} из ${totalResults}`,
    items: shows.map((show, index) => ({
      show,
      index: (page - 1) * pageSize + index + 1,
    })),
  };
};
