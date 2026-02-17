import React from 'react';
import Alert from '@mui/material/Alert';
import AlertIcon from '@mui/icons-material/Error';

interface ErrorProps {
  message: string;
  onDismiss?: () => void;
}

export const Error: React.FC<ErrorProps> = ({ message, onDismiss }) => {
  return (
    <Alert
      severity="error"
      onClose={onDismiss}
      sx={{ mb: 2, borderRadius: 1 }}
      icon={<AlertIcon />}
    >
      {message}
    </Alert>
  );
};
