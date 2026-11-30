import { useAppSelector } from '@/store/hooks';
import { selectIsActive } from '@/store/search/selectors';

export const usePresenter = () => {
  const isVisible = useAppSelector(selectIsActive);

  return { isVisible };
};
