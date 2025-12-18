import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import ErrorBoundary from './components/ErrorBoundary';
import { DesignProvider } from './contexts/DesignContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Planning from './pages/Planning';
import Products from './pages/Products';
import DesignWorkflow from './pages/DesignWorkflow';
import MyDesigns from './pages/MyDesigns';
import Settings from './pages/Settings';
import About from './components/About';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <DesignProvider>
          <BrowserRouter
            future={{
              v7_startTransition: true,
              v7_relativeSplatPath: true,
            }}
          >
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="planning" element={<Planning />} />
                <Route path="products" element={<Products />} />
              <Route path="workflow" element={<DesignWorkflow />} />
              <Route path="designs" element={<MyDesigns />} />
              <Route path="settings" element={<Settings />} />
              <Route path="about" element={<About />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </DesignProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;

