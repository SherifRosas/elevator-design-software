import { useState } from 'react';
import { Box, Tabs, Tab } from '@mui/material';
import ProductSelector from '../components/Products/ProductSelector';
import ProductComparison from '../components/Products/ProductComparison';
import { ElevatorModel } from '@elevator-design/shared';

function Products() {
  const [tab, setTab] = useState(0);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<ElevatorModel | null>(null);

  const handleProductSelect = (product: ElevatorModel) => {
    setSelectedProduct(product);
    if (!selectedProducts.includes(product.id)) {
      setSelectedProducts([...selectedProducts, product.id]);
    }
  };

  return (
    <Box>
      <Tabs value={tab} onChange={(_, newValue) => setTab(newValue)} sx={{ mb: 3 }}>
        <Tab label="Search Products" />
        <Tab label="Compare Products" disabled={selectedProducts.length < 2} />
      </Tabs>

      {tab === 0 && (
        <ProductSelector onSelect={handleProductSelect} />
      )}

      {tab === 1 && selectedProducts.length >= 2 && (
        <ProductComparison productIds={selectedProducts} />
      )}
    </Box>
  );
}

export default Products;


