import { configureStore } from '@reduxjs/toolkit';
import { favoritesReducer } from './favorites/slice';
import { searchReducer } from './search/slice';
import { sessionReducer } from './session/slice';
import { toastReducer } from './toasts/slice';

export const store = configureStore({
  reducer: {
    search: searchReducer,
    favorites: favoritesReducer,
    session: sessionReducer,
    toasts: toastReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({ thunk: false }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
