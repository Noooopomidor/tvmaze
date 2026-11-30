import { useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectToasts } from '@/store/toasts/selectors';
import { toastRemoved } from '@/store/toasts/slice';

export const usePresenter = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectToasts);

  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());

  useEffect(() => {
    const activeTimers = timers.current;
    const activeIds = new Set(items.map((toast) => toast.id));

    for (const [id, timer] of activeTimers) {
      if (!activeIds.has(id)) {
        clearTimeout(timer);
        activeTimers.delete(id);
      }
    }

    for (const toast of items) {
      if (activeTimers.has(toast.id)) continue;

      activeTimers.set(
        toast.id,
        setTimeout(() => {
          activeTimers.delete(toast.id);
          dispatch(toastRemoved(toast.id));
        }, 6000),
      );
    }
  }, [items, dispatch]);

  useEffect(() => {
    const activeTimers = timers.current;

    return () => {
      for (const timer of activeTimers.values()) clearTimeout(timer);
      activeTimers.clear();
    };
  }, []);

  return {
    isVisible: items.length > 0,
    toasts: items.slice(-3).map((toast) => ({
      ...toast,
      onDismiss: () => dispatch(toastRemoved(toast.id)),
    })),
  };
};
