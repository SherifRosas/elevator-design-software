import { Box, Paper, Typography, Grid, Card, CardContent } from '@mui/material';
import { TrafficAnalysisResult } from '@elevator-design/shared';

interface PerformanceMetricsProps {
  analysis: TrafficAnalysisResult;
}

function PerformanceMetrics({ analysis }: PerformanceMetricsProps) {
  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'excellent':
        return '#4caf50';
      case 'good':
        return '#8bc34a';
      case 'acceptable':
        return '#ff9800';
      case 'poor':
        return '#f44336';
      default:
        return '#757575';
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Performance Metrics
      </Typography>

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Quality of Service
              </Typography>
              <Box
                sx={{
                  display: 'inline-block',
                  px: 2,
                  py: 1,
                  borderRadius: 1,
                  bgcolor: getQualityColor(analysis.qualityOfService),
                  color: 'white',
                }}
              >
                <Typography variant="h6">
                  {analysis.qualityOfService.toUpperCase()}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                System Efficiency
              </Typography>
              <Typography variant="h4">
                {((analysis.handlingCapacity / (analysis.buildingParameters.buildingPopulation * 0.15)) * 100).toFixed(1)}%
              </Typography>
              <Typography variant="body2" color="text.secondary">
                of peak demand handled
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Calculation Details
              </Typography>
              <Typography variant="body2" component="div">
                <strong>Formula:</strong> {analysis.analysisData.calculations.rttFormula}
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle2" gutterBottom>Intermediate Values:</Typography>
                <Grid container spacing={2}>
                  {Object.entries(analysis.analysisData.calculations.intermediateValues).map(([key, value]) => (
                    <Grid item xs={6} sm={4} key={key}>
                      <Typography variant="body2">
                        <strong>{key}:</strong> {typeof value === 'number' ? value.toFixed(2) : value}
                      </Typography>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Paper>
  );
}

export default PerformanceMetrics;


