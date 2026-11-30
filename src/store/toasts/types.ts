export type ToastMessage = {
  id: string;
  kind: 'success' | 'error';
  message: string;
};

export type ToastState = {
  items: ToastMessage[];
};
