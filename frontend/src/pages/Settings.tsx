import { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Divider,
} from '@mui/material';
import { saveToStorage, loadFromStorage } from '../utils/storage';

interface Settings {
  units: 'imperial' | 'metric';
  autoSave: boolean;
  showTooltips: boolean;
  defaultTrafficPattern: string;
}

function Settings() {
  const [settings, setSettings] = useState<Settings>(() => {
    const saved = loadFromStorage<Settings>('settings');
    return saved || {
      units: 'imperial',
      autoSave: true,
      showTooltips: true,
      defaultTrafficPattern: 'up-peak',
    };
  });

  const handleChange = (field: keyof Settings) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    const newSettings = { ...settings, [field]: value };
    setSettings(newSettings);
    saveToStorage('settings', newSettings);
  };

  const handleSave = () => {
    saveToStorage('settings', settings);
    alert('Settings saved!');
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>

      <Paper sx={{ p: 3, mt: 3 }}>
        <Typography variant="h6" gutterBottom>
          Preferences
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <TextField
              select
              fullWidth
              label="Units"
              value={settings.units}
              onChange={handleChange('units')}
              SelectProps={{
                native: true,
              }}
            >
              <option value="imperial">Imperial (feet, inches, fpm)</option>
              <option value="metric">Metric (meters, m/s)</option>
            </TextField>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              select
              fullWidth
              label="Default Traffic Pattern"
              value={settings.defaultTrafficPattern}
              onChange={handleChange('defaultTrafficPattern')}
              SelectProps={{
                native: true,
              }}
            >
              <option value="up-peak">Up-Peak</option>
              <option value="down-peak">Down-Peak</option>
              <option value="two-way">Two-Way</option>
              <option value="interfloor">Interfloor</option>
              <option value="batch-arrival">Batch Arrival</option>
            </TextField>
          </Grid>

          <Grid item xs={12}>
            <Divider />
          </Grid>

          <Grid item xs={12}>
            <FormControlLabel
              control={
                <Switch
                  checked={settings.autoSave}
                  onChange={handleChange('autoSave')}
                />
              }
              label="Auto-save designs"
            />
          </Grid>

          <Grid item xs={12}>
            <FormControlLabel
              control={
                <Switch
                  checked={settings.showTooltips}
                  onChange={handleChange('showTooltips')}
                />
              }
              label="Show help tooltips"
            />
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
              <Button variant="outlined" onClick={() => window.location.reload()}>
                Reset to Defaults
              </Button>
              <Button variant="contained" onClick={handleSave}>
                Save Settings
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}

export default Settings;

