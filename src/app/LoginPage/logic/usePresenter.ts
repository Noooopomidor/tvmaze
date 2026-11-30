import { type ChangeEvent, type SubmitEvent, useState } from 'react';
import { getExplorerHref } from '@/navigation/loginLocation';
import { login } from './tasks/login';

export const usePresenter = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const explorerHref = getExplorerHref(window.location.href);

  const onEmailChange = (event: ChangeEvent<HTMLInputElement>) => {
    setEmail(event.currentTarget.value);
    setErrorMessage('');
  };

  const onSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isLoading) return;

    setIsLoading(true);
    setErrorMessage('');

    try {
      const result = await login(email);

      if (result.error) {
        setErrorMessage(
          result.error === 'invalid-request'
            ? 'Введите корректный email.'
            : 'Не удалось войти. Попробуйте ещё раз.',
        );
        return;
      }

      window.location.replace(explorerHref);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    email,
    isLoading,
    errorMessage,
    explorerHref,
    onEmailChange,
    onSubmit,
  };
};
