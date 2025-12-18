import { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Chip,
  CircularProgress,
  Alert,
} from '@mui/material';
import { ElevatorModel } from '@elevator-design/shared';
import { productsAPI } from '../../services/api';

interface ProductComparisonProps {
  productIds: string[];
  onClose?: () => void;
}

function ProductComparison({ productIds, onClose }: ProductComparisonProps) {
  const [comparison, setComparison] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchComparison = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await productsAPI.compare(productIds);
        setComparison(response.data);
      } catch (err: any) {
        setError(err.response?.data?.error || 'Failed to compare products');
      } finally {
        setLoading(false);
      }
    };

    if (productIds.length > 0) {
      fetchComparison();
    }
  }, [productIds]);

  if (loading) {
    return (
      <Paper sx={{ p: 3, textAlign: 'center' }}>
        <CircularProgress />
      </Paper>
    );
  }

  if (error) {
    return (
      <Paper sx={{ p: 3 }}>
        <Alert severity="error">{error}</Alert>
      </Paper>
    );
  }

  if (!comparison || comparison.products.length === 0) {
    return (
      <Paper sx={{ p: 3 }}>
        <Typography>No products to compare</Typography>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h5">Product Comparison</Typography>
        {onClose && (
          <Button onClick={onClose}>Close</Button>
        )}
      </Box>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Parameter</TableCell>
              {comparison.products.map((product: ElevatorModel) => (
                <TableCell key={product.id}>
                  <Typography variant="subtitle2">{product.series}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {product.manufacturerId.toUpperCase()}
                  </Typography>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {comparison.comparison.map((row: any, index: number) => (
              <TableRow key={index}>
                <TableCell><strong>{row.parameter}</strong></TableCell>
                {comparison.products.map((product: ElevatorModel) => (
                  <TableCell key={product.id}>
                    {String(row.values[product.id] || 'N/A')}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}

export default ProductComparison;


