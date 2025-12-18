import { Box, Paper, Typography, Link, Divider } from '@mui/material';

function About() {
  return (
    <Box>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          About Elevator Design Software
        </Typography>
        
        <Typography variant="body1" paragraph>
          Professional web-based application for designing electric and hydraulic elevators with high accuracy.
        </Typography>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom>
          Features
        </Typography>
        <Typography variant="body2" component="ul" sx={{ pl: 2 }}>
          <li>Industry-standard traffic analysis with RTT calculations</li>
          <li>Intelligent product selection from major manufacturers</li>
          <li>ADA and ASME A17.1 compliance checking</li>
          <li>Interactive 3D visualization</li>
          <li>Comprehensive PDF reports</li>
          <li>Technical drawing generation</li>
          <li>BIM export (IFC format)</li>
        </Typography>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom>
          Technology
        </Typography>
        <Typography variant="body2" paragraph>
          Built with modern web technologies:
        </Typography>
        <Typography variant="body2" component="ul" sx={{ pl: 2 }}>
          <li>Frontend: React 18, TypeScript, Material-UI, Three.js</li>
          <li>Backend: Node.js, Express, TypeScript, PostgreSQL</li>
          <li>Additional: Redis caching, PDF generation, BIM export</li>
        </Typography>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom>
          Version
        </Typography>
        <Typography variant="body2">
          Version 1.0.0
        </Typography>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom>
          Resources
        </Typography>
        <Typography variant="body2" component="div">
          <Link href="https://www.electrical-knowhow.com/2019/05/Round-Trip-Time-calculation-for-lifts.html" target="_blank" rel="noopener">
            RTT Calculation Formulas
          </Link>
          <br />
          <Link href="https://www.stanleyelevator.com/blog/ada-elevator-requirements/" target="_blank" rel="noopener">
            ADA Requirements Guide
          </Link>
          <br />
          <Link href="https://www.kone.ae/en/studio/tool/" target="_blank" rel="noopener">
            KONE Studio Tool
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}

export default About;

