import { GenreFilters } from './GenreFilters/GenreFilters';
import { usePresenter } from './logic/usePresenter';
import { Pagination } from './Pagination/Pagination';
import { ShowCard } from './ShowCard/ShowCard';
import type { ResultsProps } from './types';

export const Results = (props: ResultsProps) => {
  const { queryLabel, eyebrow, countLabel, items, isLoading } =
    usePresenter(props);

  return (
    <section className="w-full" aria-label="Подборка шоу" aria-busy={isLoading}>
      <div className="mb-3 flex min-h-4 items-center justify-between gap-4">
        <p className="m-0 font-mono text-xs leading-4 font-semibold tracking-widest text-fuchsia-400">
          {eyebrow}
        </p>
        {isLoading && (
          <p className="text-xs text-cyan-300" role="status">
            Обновляем…
          </p>
        )}
      </div>
      <div className="mb-7 flex items-start justify-between gap-4 md:gap-6">
        <h2 className="m-0 text-3xl leading-tight font-semibold tracking-tighter text-white wrap-anywhere sm:text-5xl">
          {queryLabel}
        </h2>
        <p
          className="m-0 flex shrink-0 flex-col gap-1 rounded-xl border border-cyan-300/15 bg-slate-900/70 px-3 py-2 text-right shadow-lg shadow-cyan-500/5 sm:px-4 sm:py-3"
          aria-live="polite"
        >
          <strong className="font-mono text-lg font-medium tracking-tight text-cyan-300 md:text-xl">
            {countLabel}
          </strong>
          <span className="text-xs text-slate-400">шоу в подборке</span>
        </p>
      </div>
      <GenreFilters />
      <ul className="mt-8 mb-10 grid list-none grid-cols-1 gap-9 p-0 md:grid-cols-3 md:gap-5 lg:gap-8">
        {items.map((item) => (
          <li key={item.show.id} className="min-w-0">
            <ShowCard show={item.show} index={item.index} />
          </li>
        ))}
      </ul>
      <Pagination />
    </section>
  );
};
