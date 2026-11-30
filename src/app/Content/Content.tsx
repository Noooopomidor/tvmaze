import { usePresenter } from './logic/usePresenter';
import { Results } from './Results/Results';
import { SearchStatus } from './SearchStatus/SearchStatus';

export const Content = () => {
  const { isActive, isLoading, showResults, searchStatus } = usePresenter();

  if (!isActive) return null;

  return (
    <main className="flex-1 py-8 sm:py-10" aria-busy={isLoading}>
      {searchStatus && <SearchStatus kind={searchStatus.kind} />}
      {showResults && <Results isLoading={isLoading} />}
    </main>
  );
};
