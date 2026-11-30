export const isLoginLocation = (search: string) =>
  new URLSearchParams(search).get('view') === 'login';

export const getLoginHref = (href: string) => {
  const url = new URL(href);
  url.searchParams.set('view', 'login');
  return url.href;
};

export const getExplorerHref = (href: string) => {
  const url = new URL(href);
  url.searchParams.delete('view');
  return url.href;
};
