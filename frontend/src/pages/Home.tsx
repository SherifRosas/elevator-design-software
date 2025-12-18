import { Typography, Box, Button, Grid, Card, CardContent } from '@mui/material';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <Box>
      <Typography variant="h3" component="h1" gutterBottom>
        Elevator Design Software
      </Typography>
      <Typography variant="h6" color="text.secondary" paragraph>
        Professional elevator design tool with traffic analysis, product selection, and compliance checking
      </Typography>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Traffic Analysis
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Calculate RTT, handling capacity, and optimize elevator system performance
              </Typography>
            <Button component={Link} to="/workflow" variant="contained" fullWidth>
              Start Design Workflow
            </Button>
            <Button component={Link} to="/planning" variant="outlined" fullWidth sx={{ mt: 1 }}>
              Quick Planning
            </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Product Selection
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Browse manufacturer products and find the perfect elevator for your project
              </Typography>
              <Button component={Link} to="/products" variant="contained" fullWidth>
                Browse Products
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Compliance Checking
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Verify ADA and ASME A17.1 compliance for your elevator design
              </Typography>
              <Button variant="outlined" fullWidth disabled>
                Coming Soon
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Home;

