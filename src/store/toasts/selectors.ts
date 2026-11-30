import type { RootState } from '@/store/index';

export const selectToasts = (state: RootState) => state.toasts.items;
