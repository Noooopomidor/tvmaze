export type ToastProps = {
  kind: 'success' | 'error';
  message: string;
  onDismiss: () => void;
};
