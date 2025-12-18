import { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  MenuItem,
  TextField,
  Grid,
} from '@mui/material';
import { BuildingParameters } from '@elevator-design/shared';
import api from '../services/api';

interface ExampleBuilderProps {
  onLoad: (params: BuildingParameters) => void;
}

function ExampleBuilder({ onLoad }: ExampleBuilderProps) {
  const [selectedExample, setSelectedExample] = useState<string>('');
  const [examples, setExamples] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const loadExamples = async () => {
    if (examples.length > 0) return;
    
    setLoading(true);
    try {
      // In a real app, this would fetch from API
      // For now, use hardcoded examples
      const sampleExamples = [
        {
          name: "Small Office Building",
          type: "office",
          floors: 5,
          population: 200,
          interfloorDistance: 12,
        },
        {
          name: "Mid-Rise Office Tower",
          type: "office",
          floors: 15,
          population: 1500,
          interfloorDistance: 12,
        },
        {
          name: "Residential Apartment",
          type: "residential",
          floors: 8,
          population: 120,
          interfloorDistance: 10,
        },
      ];
      setExamples(sampleExamples);
    } catch (error) {
      console.error('Failed to load examples:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadExample = () => {
    const example = examples.find(e => e.name === selectedExample);
    if (example) {
      const params: BuildingParameters = {
        buildingType: example.type,
        numberOfFloors: example.floors,
        interfloorDistance: example.interfloorDistance,
        buildingPopulation: example.population,
        trafficPattern: 'up-peak',
      };
      onLoad(params);
    }
  };

  useEffect(() => {
    loadExamples();
  }, []);

  return (
    <Paper sx={{ p: 2, mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        Load Example Building
      </Typography>
      <Grid container spacing={2} alignItems="flex-end">
        <Grid item xs={12} md={8}>
          <TextField
            select
            fullWidth
            label="Select Example"
            value={selectedExample}
            onChange={(e) => setSelectedExample(e.target.value)}
            disabled={loading || examples.length === 0}
          >
            {examples.map((example) => (
              <MenuItem key={example.name} value={example.name}>
                {example.name} - {example.type} ({example.floors} floors, {example.population} people)
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12} md={4}>
          <Button
            variant="contained"
            fullWidth
            onClick={handleLoadExample}
            disabled={!selectedExample}
          >
            Load Example
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
}

export default ExampleBuilder;

