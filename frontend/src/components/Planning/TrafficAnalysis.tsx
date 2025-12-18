import { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  CircularProgress,
  Alert,
  Card,
  CardContent,
} from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { BuildingParameters, TrafficAnalysisResult } from '@elevator-design/shared';
import { trafficAPI } from '../../services/api';

interface TrafficAnalysisProps {
  buildingParams: BuildingParameters;
  onNext: (analysis: TrafficAnalysisResult) => void;
}

function TrafficAnalysis({ buildingParams, onNext }: TrafficAnalysisProps) {
  const [elevatorParams, setElevatorParams] = useState({
    ratedSpeed: 200, // fpm
    carCapacity: 13, // passengers
    doorType: 'center-opening' as const,
    doorWidth: 42, // inches
  });
  const [numberOfElevators, setNumberOfElevators] = useState(2);
  const [analysis, setAnalysis] = useState<TrafficAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const performAnalysis = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await trafficAPI.analyze({
        buildingParams,
        elevatorParams,
        numberOfElevators,
      });
      setAnalysis(response.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to perform traffic analysis');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    performAnalysis();
  }, [numberOfElevators]);

  const handleOptimize = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await trafficAPI.optimize({
        buildingParams,
        elevatorParams,
        targetInterval: 30,
        targetWaitingTime: 25,
      });
      setAnalysis(response.data.analysis);
      setNumberOfElevators(response.data.recommendedCount);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to optimize');
    } finally {
      setLoading(false);
    }
  };

  if (!analysis) {
    return (
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Traffic Analysis
        </Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type="number"
              label="Rated Speed (fpm)"
              value={elevatorParams.ratedSpeed}
              onChange={(e) => setElevatorParams(prev => ({ ...prev, ratedSpeed: parseInt(e.target.value) || 0 }))}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type="number"
              label="Car Capacity (passengers)"
              value={elevatorParams.carCapacity}
              onChange={(e) => setElevatorParams(prev => ({ ...prev, carCapacity: parseInt(e.target.value) || 0 }))}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type="number"
              label="Door Width (inches)"
              value={elevatorParams.doorWidth}
              onChange={(e) => setElevatorParams(prev => ({ ...prev, doorWidth: parseInt(e.target.value) || 0 }))}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type="number"
              label="Number of Elevators"
              value={numberOfElevators}
              onChange={(e) => setNumberOfElevators(parseInt(e.target.value) || 1)}
              inputProps={{ min: 1 }}
            />
          </Grid>
          <Grid item xs={12}>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button variant="contained" onClick={performAnalysis} disabled={loading}>
                {loading ? <CircularProgress size={24} /> : 'Analyze'}
              </Button>
              <Button variant="outlined" onClick={handleOptimize} disabled={loading}>
                Optimize
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Traffic Analysis Results
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Round Trip Time</Typography>
              <Typography variant="h4">{analysis.roundTripTime.toFixed(1)}s</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Handling Capacity</Typography>
              <Typography variant="h4">{analysis.handlingCapacity.toFixed(1)} passengers/5min</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Interval</Typography>
              <Typography variant="h4">{analysis.interval.toFixed(1)}s</Typography>
              <Typography variant="body2" color="text.secondary">
                Quality: {analysis.qualityOfService}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Waiting Time</Typography>
              <Typography variant="h4">{analysis.waitingTime.toFixed(1)}s</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Avg Passengers/Trip</Typography>
              <Typography variant="h5">{analysis.averagePassengersPerTrip.toFixed(1)}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Avg Stops</Typography>
              <Typography variant="h5">{analysis.averageStops.toFixed(1)}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Elevators Required</Typography>
              <Typography variant="h5">{analysis.numberOfElevatorsRequired}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            <Button variant="outlined" onClick={() => setAnalysis(null)}>
              Back
            </Button>
            <Button variant="contained" onClick={() => onNext(analysis)}>
              Next: Product Selection
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
}

export default TrafficAnalysis;


