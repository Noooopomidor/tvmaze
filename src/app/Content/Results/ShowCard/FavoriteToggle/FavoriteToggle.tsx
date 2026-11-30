import { Button } from '@/app/ui-kit/Button/Button';
import { usePresenter } from './logic/usePresenter';
import type { FavoriteToggleProps } from './types';

export const FavoriteToggle = (props: FavoriteToggleProps) => {
  const {
    isVisible,
    isFavorite,
    isLoading,
    onToggle,
    ariaLabel,
    symbol,
    className,
  } = usePresenter(props);

  if (!isVisible) return null;

  return (
    <Button
      variant="ghost"
      className={className}
      aria-label={ariaLabel}
      title={ariaLabel}
      aria-pressed={isFavorite}
      disabled={isLoading}
      onClick={onToggle}
    >
      <span aria-hidden="true">{symbol}</span>
    </Button>
  );
};
