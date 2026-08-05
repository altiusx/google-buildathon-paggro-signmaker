import { forwardRef } from 'react';
import { SnackbarContent, useSnackbar, type CustomContentProps } from 'notistack';
import { Cat, Sparkles, X } from 'lucide-react';

interface CatToastProps extends CustomContentProps {
  headline?: string;
}

export const CatToast = forwardRef<HTMLDivElement, CatToastProps>(({
  id,
  message,
  headline = 'PURR-FECT! SIGN CREATED'
}, ref) => {
  const { closeSnackbar } = useSnackbar();

  return (
    <SnackbarContent ref={ref} className="cat-toast-wrapper">
      <div className="cat-toast-card">
        <div className="cat-toast-icon">
          <Cat size={22} className="cat-icon-animated" />
        </div>

        <div className="cat-toast-content">
          <div className="cat-toast-header">
            <span className="cat-toast-badge">
              <Sparkles size={12} />
              <span>{headline}</span>
            </span>
            <span className="cat-approved-tag">MEOW APPROVED 🐾</span>
          </div>
          <p className="cat-toast-message">{message}</p>
        </div>

        <button className="cat-toast-close" onClick={() => closeSnackbar(id)}>
          <X size={16} />
        </button>
      </div>
    </SnackbarContent>
  );
});

CatToast.displayName = 'CatToast';
