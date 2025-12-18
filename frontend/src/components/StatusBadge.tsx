import { Chip } from '@mui/material';

interface StatusBadgeProps {
  status: 'compliant' | 'non-compliant' | 'warning' | 'info' | 'success' | 'error';
  label: string;
}

function StatusBadge({ status, label }: StatusBadgeProps) {
  const colorMap = {
    compliant: 'success' as const,
    'non-compliant': 'error' as const,
    warning: 'warning' as const,
    info: 'info' as const,
    success: 'success' as const,
    error: 'error' as const,
  };

  return (
    <Chip
      label={label}
      color={colorMap[status]}
      size="small"
    />
  );
}

export default StatusBadge;

