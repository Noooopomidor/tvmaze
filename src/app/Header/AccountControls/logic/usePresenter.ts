import { useState } from 'react';
import { getLoginHref } from '@/navigation/loginLocation';
import { useAppSelector } from '@/store/hooks';
import { selectEmail } from '@/store/session/selectors';
import { logout } from './tasks/logout';

export const usePresenter = () => {
  const email = useAppSelector(selectEmail);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const loginHref = getLoginHref(window.location.href);

  const onLogout = async () => {
    if (isLoading) return;

    setIsLoading(true);
    setErrorMessage('');

    try {
      const result = await logout();

      if (result.error) {
        setErrorMessage('Не удалось выйти. Попробуйте ещё раз.');
        return;
      }

      window.location.reload();
    } finally {
      setIsLoading(false);
    }
  };

  return { email, loginHref, isLoading, errorMessage, onLogout };
};
