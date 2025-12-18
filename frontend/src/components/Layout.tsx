import { Outlet, Link, useLocation } from 'react-router-dom';
import { Container, AppBar, Toolbar, Typography, Button, Box } from '@mui/material';

function Layout() {
  const location = useLocation();

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>
              Elevator Design Software
            </Link>
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              component={Link}
              to="/planning"
              color="inherit"
              variant={location.pathname === '/planning' ? 'outlined' : 'text'}
            >
              Planning
            </Button>
            <Button
              component={Link}
              to="/products"
              color="inherit"
              variant={location.pathname === '/products' ? 'outlined' : 'text'}
            >
              Products
            </Button>
            <Button
              component={Link}
              to="/designs"
              color="inherit"
              variant={location.pathname === '/designs' ? 'outlined' : 'text'}
            >
              My Designs
            </Button>
            <Button
              component={Link}
              to="/settings"
              color="inherit"
              variant={location.pathname === '/settings' ? 'outlined' : 'text'}
            >
              Settings
            </Button>
            <Button
              component={Link}
              to="/about"
              color="inherit"
              variant={location.pathname === '/about' ? 'outlined' : 'text'}
            >
              About
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
      <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        <Outlet />
      </Container>
    </>
  );
}

export default Layout;
