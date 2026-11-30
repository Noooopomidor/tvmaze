import { useEffect, useMemo, useRef } from 'react';

export const useDebounce = <Args extends unknown[], Result>(
  callback: (...args: Args) => Result,
  delay: number,
) => {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const { debounce, cancel } = useMemo(() => {
    let cancelPending: (() => void) | null = null;

    const cancel = () => {
      cancelPending?.();
      cancelPending = null;
    };

    const debounce = (...args: Args) => {
      cancel();

      return new Promise<Awaited<Result> | undefined>((resolve, reject) => {
        const timer = setTimeout(async () => {
          cancelPending = null;

          try {
            resolve(await callbackRef.current(...args));
          } catch (error) {
            reject(error);
          }
        }, delay);

        cancelPending = () => {
          clearTimeout(timer);
          resolve(undefined);
        };
      });
    };

    return { debounce, cancel };
  }, [delay]);

  useEffect(() => cancel, [cancel]);

  return { debounce, cancel };
};
