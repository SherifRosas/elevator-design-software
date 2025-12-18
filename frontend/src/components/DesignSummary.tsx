import { Box, Paper, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import { ElevatorDesign } from '@elevator-design/shared';
import { formatNumber, formatTime, formatDimensions } from '../utils/formatters';
import { downloadJSON } from '../utils/download';

interface DesignSummaryProps {
  design: ElevatorDesign;
  onExport?: () => void;
}

function DesignSummary({ design, onExport }: DesignSummaryProps) {
  const handleExportJSON = () => {
    downloadJSON(design, `elevator-design-${design.name.replace(/\s+/g, '-')}.json`);
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h5">Design Summary</Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" size="small" onClick={handleExportJSON}>
            Export JSON
          </Button>
          {onExport && (
            <Button variant="contained" size="small" onClick={onExport}>
              Generate Report
            </Button>
          )}
        </Box>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Building Information</Typography>
              <Typography variant="body2">
                <strong>Type:</strong> {design.buildingParameters.buildingType}
              </Typography>
              <Typography variant="body2">
                <strong>Floors:</strong> {design.buildingParameters.numberOfFloors}
              </Typography>
              <Typography variant="body2">
                <strong>Population:</strong> {design.buildingParameters.buildingPopulation.toLocaleString()}
              </Typography>
              <Typography variant="body2">
                <strong>Interfloor Distance:</strong> {formatNumber(design.buildingParameters.interfloorDistance, 'ft')}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {design.trafficAnalysis && (
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Traffic Analysis</Typography>
                <Typography variant="body2">
                  <strong>RTT:</strong> {formatTime(design.trafficAnalysis.roundTripTime)}
                </Typography>
                <Typography variant="body2">
                  <strong>Handling Capacity:</strong> {design.trafficAnalysis.handlingCapacity.toFixed(1)} passengers/5min
                </Typography>
                <Typography variant="body2">
                  <strong>Interval:</strong> {formatTime(design.trafficAnalysis.interval)}
                </Typography>
                <Typography variant="body2">
                  <strong>Elevators Required:</strong> {design.trafficAnalysis.numberOfElevatorsRequired}
                </Typography>
                <Typography variant="body2">
                  <strong>Quality:</strong> {design.trafficAnalysis.qualityOfService}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        )}

        {design.selectedModel && (
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Selected Product</Typography>
                <Typography variant="body2">
                  <strong>Manufacturer:</strong> {design.selectedModel.manufacturerId.toUpperCase()}
                </Typography>
                <Typography variant="body2">
                  <strong>Series:</strong> {design.selectedModel.series}
                </Typography>
                <Typography variant="body2">
                  <strong>Type:</strong> {design.selectedModel.type}
                </Typography>
                <Typography variant="body2">
                  <strong>Capacity:</strong> {design.selectedModel.performance.capacity.min}-{design.selectedModel.performance.capacity.max} lbs
                </Typography>
                <Typography variant="body2">
                  <strong>Speed:</strong> {design.selectedModel.performance.speed.min}-{design.selectedModel.performance.speed.max} fpm
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        )}

        {design.compliance && (
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Compliance Status</Typography>
                <Typography variant="body2" color={design.compliance.ada?.compliant ? 'success.main' : 'error.main'}>
                  <strong>ADA:</strong> {design.compliance.ada?.compliant ? 'Compliant' : 'Non-Compliant'}
                </Typography>
                <Typography variant="body2" color={design.compliance.safety?.compliant ? 'success.main' : 'error.main'}>
                  <strong>Safety:</strong> {design.compliance.safety?.compliant ? 'Compliant' : 'Non-Compliant'}
                </Typography>
                {design.compliance.ada && design.compliance.ada.violations.length > 0 && (
                  <Typography variant="body2" color="error.main" sx={{ mt: 1 }}>
                    {design.compliance.ada.violations.length} violation(s) found
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        )}
      </Grid>
    </Paper>
  );
}

export default DesignSummary;

