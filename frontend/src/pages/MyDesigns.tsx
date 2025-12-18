import { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  CircularProgress,
  Alert,
} from '@mui/material';
import { Delete, Edit, Visibility, Add } from '@mui/icons-material';
import api from '../services/api';
import { ElevatorDesign } from '@elevator-design/shared';

interface DesignListItem {
  id: string;
  name: string;
  building_type: string;
  number_of_floors: number;
  created_at: string;
  updated_at: string;
}

function MyDesigns() {
  const [designs, setDesigns] = useState<DesignListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedDesign, setSelectedDesign] = useState<ElevatorDesign | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);

  useEffect(() => {
    loadDesigns();
  }, []);

  const loadDesigns = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/designs');
      setDesigns(response.data || []);
    } catch (err: any) {
      // If database is not available, show empty list with info message
      if (err.response?.status === 503 || err.response?.status === 500) {
        setDesigns([]);
        setError('Database not available. Install PostgreSQL to save and load designs. Other features work without database.');
      } else {
        setError(err.response?.data?.error || 'Failed to load designs');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this design?')) {
      return;
    }

    try {
      await api.delete(`/designs/${id}`);
      loadDesigns();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to delete design');
    }
  };

  const handleView = async (id: string) => {
    try {
      const response = await api.get(`/designs/${id}`);
      setSelectedDesign(response.data.design_data);
      setViewDialogOpen(true);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load design');
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">My Designs</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => setDialogOpen(true)}>
          New Design
        </Button>
      </Box>

      {error && (
        <Alert 
          severity={error.includes('Database not available') ? 'info' : 'error'} 
          sx={{ mb: 2 }} 
          onClose={() => setError(null)}
        >
          {error}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Building Type</TableCell>
                <TableCell>Floors</TableCell>
                <TableCell>Created</TableCell>
                <TableCell>Updated</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {designs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    <Typography variant="body2" color="text.secondary">
                      No designs saved yet. Create a new design to get started.
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                designs.map((design) => (
                  <TableRow key={design.id}>
                    <TableCell>{design.name}</TableCell>
                    <TableCell>{design.building_type}</TableCell>
                    <TableCell>{design.number_of_floors}</TableCell>
                    <TableCell>{new Date(design.created_at).toLocaleDateString()}</TableCell>
                    <TableCell>{new Date(design.updated_at).toLocaleDateString()}</TableCell>
                    <TableCell align="right">
                      <IconButton size="small" onClick={() => handleView(design.id)}>
                        <Visibility />
                      </IconButton>
                      <IconButton size="small" onClick={() => handleDelete(design.id)}>
                        <Delete />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Design Details</DialogTitle>
        <DialogContent>
          {selectedDesign && (
            <Box>
              <Typography variant="h6" gutterBottom>
                {selectedDesign.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Building Type: {selectedDesign.buildingParameters.buildingType}
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Number of Floors: {selectedDesign.buildingParameters.numberOfFloors}
              </Typography>
              {selectedDesign.selectedModel && (
                <Typography variant="body2" color="text.secondary">
                  Selected Model: {selectedDesign.selectedModel.series}
                </Typography>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default MyDesigns;

