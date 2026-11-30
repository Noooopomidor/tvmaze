import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store/index';
import type { CatalogPage } from './types';

const emptyResult: CatalogPage = {
  query: '',
  shows: [],
  genres: [],
  selectedGenre: null,
  page: 1,
  pageSize: 3,
  totalPages: 1,
  totalCount: 0,
  totalResults: 0,
};

export const selectMode = (state: RootState) => state.search.mode;

export const selectQuery = (state: RootState) => state.search.query;

export const selectStatus = (state: RootState) => state.search.status;

export const selectError = (state: RootState) => state.search.error;

export const selectSelectedGenre = (state: RootState) =>
  state.search.selectedGenre;

export const selectRequestedPage = (state: RootState) => state.search.page;

export const selectPreparedResults = (state: RootState) =>
  state.search.result ?? emptyResult;

export const selectShows = (state: RootState) =>
  selectPreparedResults(state).shows;

export const selectGenres = (state: RootState) =>
  selectPreparedResults(state).genres;

export const selectIsActive = (state: RootState) =>
  selectMode(state) === 'favorites' || selectQuery(state).trim().length > 0;

export const selectIsLoading = (state: RootState) =>
  selectStatus(state) === 'loading';

export const selectHasResults = (state: RootState) =>
  selectShows(state).length > 0;

export const selectPagination = createSelector(
  [selectPreparedResults],
  ({ page, pageSize, totalPages, totalCount }) => ({
    page,
    pageSize,
    totalPages,
    totalCount,
  }),
);
