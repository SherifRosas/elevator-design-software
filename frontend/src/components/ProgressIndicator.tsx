import { Box, LinearProgress, Typography } from '@mui/material';

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
  label?: string;
}

function ProgressIndicator({ currentStep, totalSteps, label }: ProgressIndicatorProps) {
  const percentage = (currentStep / totalSteps) * 100;

  return (
    <Box sx={{ width: '100%', mb: 2 }}>
      {label && (
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {label}
        </Typography>
      )}
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Box sx={{ width: '100%', mr: 1 }}>
          <LinearProgress variant="determinate" value={percentage} />
        </Box>
        <Box sx={{ minWidth: 35 }}>
          <Typography variant="body2" color="text.secondary">
            {currentStep}/{totalSteps}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default ProgressIndicator;

