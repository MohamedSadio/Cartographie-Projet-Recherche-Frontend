import React, { useEffect } from 'react';
import Alert from '@mui/material/Alert';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

interface SuccessProps {
  message: string;
  onDismiss?: () => void;
  duration?: number;
}

export const Success: React.FC<SuccessProps> = ({
  message,
  onDismiss,
  duration = 3000,
}) => {
  useEffect(() => {
    if (duration && onDismiss) {
      const timer = setTimeout(onDismiss, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onDismiss]);

  return (
    <Alert
      severity="success"
      onClose={onDismiss}
      sx={{ mb: 2, borderRadius: 1 }}
      icon={<CheckCircleIcon />}
    >
      {message}
    </Alert>
  );
};
