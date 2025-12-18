import { useState } from 'react';
import {
  Box,
  Paper,
  TextField,
  MenuItem,
  Grid,
  Typography,
  Button,
} from '@mui/material';
import { BuildingParameters as BuildingParamsType, BuildingType, TrafficPattern } from '@elevator-design/shared';

interface BuildingParametersProps {
  onNext: (params: BuildingParamsType) => void;
  initialValues?: Partial<BuildingParamsType>;
}

const buildingTypes: BuildingType[] = [
  'office',
  'residential',
  'hotel',
  'hospital',
  'school',
  'shopping-center',
  'mixed-use',
];

const trafficPatterns: TrafficPattern[] = [
  'up-peak',
  'down-peak',
  'two-way',
  'interfloor',
  'batch-arrival',
];

function BuildingParameters({ onNext, initialValues }: BuildingParametersProps) {
  const [formData, setFormData] = useState<Partial<BuildingParamsType>>({
    buildingType: initialValues?.buildingType || 'office',
    numberOfFloors: initialValues?.numberOfFloors || 5,
    interfloorDistance: initialValues?.interfloorDistance || 12,
    buildingPopulation: initialValues?.buildingPopulation || 100,
    effectivePopulation: initialValues?.effectivePopulation,
    peakPeriodDuration: initialValues?.peakPeriodDuration || 5,
    trafficPattern: initialValues?.trafficPattern || 'up-peak',
    arrivalRate: initialValues?.arrivalRate,
  });

  const handleChange = (field: keyof BuildingParamsType) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: field === 'numberOfFloors' || field === 'buildingPopulation' || field === 'peakPeriodDuration'
        ? parseInt(value) || 0
        : field === 'interfloorDistance' || field === 'arrivalRate' || field === 'effectivePopulation'
        ? parseFloat(value) || 0
        : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.buildingType && formData.numberOfFloors && formData.interfloorDistance && formData.buildingPopulation && formData.trafficPattern) {
      onNext(formData as BuildingParamsType);
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Building Parameters
      </Typography>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <TextField
              select
              fullWidth
              label="Building Type"
              value={formData.buildingType}
              onChange={handleChange('buildingType')}
              required
            >
              {buildingTypes.map(type => (
                <MenuItem key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ')}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type="number"
              label="Number of Floors"
              value={formData.numberOfFloors}
              onChange={handleChange('numberOfFloors')}
              required
              inputProps={{ min: 2 }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type="number"
              label="Interfloor Distance (feet)"
              value={formData.interfloorDistance}
              onChange={handleChange('interfloorDistance')}
              required
              inputProps={{ min: 8, max: 20, step: 0.5 }}
              helperText="Typical: 10-14 feet"
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type="number"
              label="Building Population"
              value={formData.buildingPopulation}
              onChange={handleChange('buildingPopulation')}
              required
              inputProps={{ min: 1 }}
              helperText="Total number of people in building"
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type="number"
              label="Effective Population"
              value={formData.effectivePopulation || ''}
              onChange={handleChange('effectivePopulation')}
              inputProps={{ min: 1 }}
              helperText="Optional: Typically 80-90% of total population"
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              select
              fullWidth
              label="Traffic Pattern"
              value={formData.trafficPattern}
              onChange={handleChange('trafficPattern')}
              required
            >
              {trafficPatterns.map(pattern => (
                <MenuItem key={pattern} value={pattern}>
                  {pattern.charAt(0).toUpperCase() + pattern.slice(1).replace('-', ' ')}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type="number"
              label="Arrival Rate (%)"
              value={formData.arrivalRate || ''}
              onChange={handleChange('arrivalRate')}
              inputProps={{ min: 1, max: 100, step: 0.1 }}
              helperText="Percentage of population arriving in 5-minute peak period"
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type="number"
              label="Peak Period Duration (minutes)"
              value={formData.peakPeriodDuration}
              onChange={handleChange('peakPeriodDuration')}
              inputProps={{ min: 1, max: 15 }}
              helperText="Typically 5 minutes"
            />
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
              <Button type="submit" variant="contained" size="large">
                Next: Traffic Analysis
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>
    </Paper>
  );
}

export default BuildingParameters;


