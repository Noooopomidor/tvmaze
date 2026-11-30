import type { ApiErrorCode } from '@/api/errors';

export const getSuccessMessage = (
  name: string,
  isFavorite: boolean,
  changed: boolean,
) => {
  if (!changed) {
    return isFavorite
      ? `«${name}» уже в избранном.`
      : `«${name}» уже удалено из избранного.`;
  }

  return isFavorite
    ? `Добавлено в избранное: «${name}».`
    : `Удалено из избранного: «${name}».`;
};

export const getErrorMessage = (code: ApiErrorCode) => {
  if (code === 'unauthorized')
    return 'Войдите снова, чтобы изменить избранное.';
  if (code === 'rate-limit')
    return 'Слишком много запросов. Подождите немного и попробуйте ещё раз.';
  if (code === 'network')
    return 'Не удалось связаться с сервером. Проверьте соединение.';

  return 'Не удалось изменить избранное. Попробуйте ещё раз.';
};
