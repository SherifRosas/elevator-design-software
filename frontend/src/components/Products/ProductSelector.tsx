import { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  MenuItem,
  Card,
  CardContent,
  CardActions,
  Chip,
  CircularProgress,
  Alert,
} from '@mui/material';
import { ProductSelectionCriteria, ElevatorModel } from '@elevator-design/shared';
import { productsAPI } from '../../services/api';

interface ProductSelectorProps {
  onSelect: (product: ElevatorModel) => void;
  initialCriteria?: Partial<ProductSelectionCriteria>;
}

function ProductSelector({ onSelect, initialCriteria }: ProductSelectorProps) {
  const [criteria, setCriteria] = useState<Partial<ProductSelectionCriteria>>({
    buildingType: initialCriteria?.buildingType || 'office',
    numberOfFloors: initialCriteria?.numberOfFloors || 5,
    requiredCapacity: initialCriteria?.requiredCapacity || 13,
    requiredSpeed: initialCriteria?.requiredSpeed || 200,
    ...initialCriteria,
  });
  const [products, setProducts] = useState<ElevatorModel[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await productsAPI.search(criteria);
      setProducts(response.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to search products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (criteria.buildingType && criteria.numberOfFloors && criteria.requiredCapacity && criteria.requiredSpeed) {
      searchProducts();
    }
  }, []);

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Product Selection
      </Typography>

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} md={6}>
          <TextField
            select
            fullWidth
            label="Building Type"
            value={criteria.buildingType}
            onChange={(e) => setCriteria(prev => ({ ...prev, buildingType: e.target.value as any }))}
          >
            <MenuItem value="office">Office</MenuItem>
            <MenuItem value="residential">Residential</MenuItem>
            <MenuItem value="hotel">Hotel</MenuItem>
            <MenuItem value="hospital">Hospital</MenuItem>
            <MenuItem value="school">School</MenuItem>
            <MenuItem value="shopping-center">Shopping Center</MenuItem>
            <MenuItem value="mixed-use">Mixed Use</MenuItem>
          </TextField>
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            type="number"
            label="Number of Floors"
            value={criteria.numberOfFloors}
            onChange={(e) => setCriteria(prev => ({ ...prev, numberOfFloors: parseInt(e.target.value) || 0 }))}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            type="number"
            label="Required Capacity (passengers)"
            value={criteria.requiredCapacity}
            onChange={(e) => setCriteria(prev => ({ ...prev, requiredCapacity: parseInt(e.target.value) || 0 }))}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            type="number"
            label="Required Speed (fpm)"
            value={criteria.requiredSpeed}
            onChange={(e) => setCriteria(prev => ({ ...prev, requiredSpeed: parseInt(e.target.value) || 0 }))}
          />
        </Grid>

        <Grid item xs={12}>
          <Button variant="contained" onClick={searchProducts} disabled={loading}>
            {loading ? <CircularProgress size={24} /> : 'Search Products'}
          </Button>
        </Grid>
      </Grid>

      {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}

      {products.length > 0 && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" gutterBottom>
            Matching Products ({products.length})
          </Typography>
          <Grid container spacing={2}>
            {products.map((product) => (
              <Grid item xs={12} md={6} key={product.id}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      {product.series}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {product.manufacturerId.toUpperCase()}
                    </Typography>
                    <Box sx={{ mt: 2, mb: 2 }}>
                      <Chip label={product.type} size="small" sx={{ mr: 1 }} />
                      {product.features.accessibility.adaCompliant && (
                        <Chip label="ADA Compliant" color="success" size="small" />
                      )}
                    </Box>
                    <Typography variant="body2">
                      <strong>Capacity:</strong> {product.performance.capacity.min}-{product.performance.capacity.max} lbs
                    </Typography>
                    <Typography variant="body2">
                      <strong>Speed:</strong> {product.performance.speed.min}-{product.performance.speed.max} fpm
                    </Typography>
                    <Typography variant="body2">
                      <strong>Max Travel:</strong> {product.performance.travel.maxHeight} ft
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button size="small" onClick={() => onSelect(product)}>
                      Select
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Paper>
  );
}

export default ProductSelector;


