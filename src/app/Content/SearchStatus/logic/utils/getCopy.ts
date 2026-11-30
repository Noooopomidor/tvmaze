import type { ApiErrorCode } from '@/api/errors';
import type { SearchStatusProps } from '@/app/Content/SearchStatus/types';
import type { SearchMode } from '@/store/search/types';

const errorMessages: Record<ApiErrorCode, string> = {
  'invalid-request': 'Проверьте параметры запроса и попробуйте ещё раз.',
  unauthorized: 'Войдите в аккаунт, чтобы открыть избранное.',
  'rate-limit':
    'Слишком много запросов. Подождите немного и повторите попытку.',
  server: 'Сервер временно недоступен. Попробуйте ещё раз.',
  network: 'Не удалось связаться с сервером. Проверьте соединение.',
};

export const getCopy = (
  kind: SearchStatusProps['kind'],
  query: string,
  error: ApiErrorCode | null,
  mode: SearchMode,
) => {
  if (kind === 'loading') {
    if (mode === 'favorites') {
      return {
        title: 'Загружаем избранное…',
        message: 'Получаем избранное с сервера.',
      };
    }

    return {
      title: 'Ищем следующую историю…',
      message: 'Ищем совпадения в каталоге шоу.',
    };
  }

  if (kind === 'error') {
    const fallback =
      mode === 'favorites'
        ? 'Не удалось загрузить избранное. Попробуйте ещё раз.'
        : 'Не удалось получить шоу. Попробуйте ещё раз.';

    return {
      title: 'Небольшая пауза',
      message: (error && errorMessages[error]) || fallback,
    };
  }

  if (mode === 'favorites') {
    return {
      title: 'Пока ни одной истории',
      message: 'Нажмите на звезду у шоу, чтобы сохранить его здесь.',
    };
  }

  return {
    title: 'Пока без совпадений',
    message: `По запросу «${query.trim()}» ничего не нашлось. Попробуйте другое название.`,
  };
};
