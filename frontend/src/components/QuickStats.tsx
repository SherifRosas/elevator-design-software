import { Box, Paper, Typography, Grid } from '@mui/material';
import { TrafficAnalysisResult } from '@elevator-design/shared';
import { formatTime } from '../utils/formatters';

interface QuickStatsProps {
  analysis: TrafficAnalysisResult;
}

function QuickStats({ analysis }: QuickStatsProps) {
  const stats = [
    {
      label: 'Round Trip Time',
      value: formatTime(analysis.roundTripTime),
      color: 'primary',
    },
    {
      label: 'Handling Capacity',
      value: `${analysis.handlingCapacity.toFixed(1)} passengers/5min`,
      color: 'success',
    },
    {
      label: 'Interval',
      value: formatTime(analysis.interval),
      color: 'info',
    },
    {
      label: 'Waiting Time',
      value: formatTime(analysis.waitingTime),
      color: analysis.waitingTime > 30 ? 'warning' : 'success',
    },
    {
      label: 'Elevators Required',
      value: analysis.numberOfElevatorsRequired.toString(),
      color: 'primary',
    },
    {
      label: 'Quality of Service',
      value: analysis.qualityOfService.toUpperCase(),
      color: analysis.qualityOfService === 'excellent' || analysis.qualityOfService === 'good' ? 'success' : 'warning',
    },
  ];

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>
        Quick Stats
      </Typography>
      <Grid container spacing={2}>
        {stats.map((stat, index) => (
          <Grid item xs={6} md={4} key={index}>
            <Box>
              <Typography variant="caption" color="text.secondary">
                {stat.label}
              </Typography>
              <Typography variant="h6" color={`${stat.color}.main`}>
                {stat.value}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Paper>
  );
}

export default QuickStats;

