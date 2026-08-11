import { toast } from 'sonner';

export const showToast = {
  success: (title: string, description?: string) => {
    toast.success(title, {
      description,
      style: {
        borderRadius: '12px',
        border: '1px solid rgba(22, 163, 74, 0.2)',
      },
    });
  },
  error: (title: string, description?: string) => {
    toast.error(title, {
      description,
      style: {
        borderRadius: '12px',
        border: '1px solid rgba(220, 38, 38, 0.2)',
      },
    });
  },
  info: (title: string, description?: string) => {
    toast.info(title, {
      description,
      style: {
        borderRadius: '12px',
        border: '1px solid rgba(37, 99, 235, 0.2)',
      },
    });
  },
  warning: (title: string, description?: string) => {
    toast.warning(title, {
      description,
      style: {
        borderRadius: '12px',
        border: '1px solid rgba(245, 158, 11, 0.2)',
      },
    });
  },
};
