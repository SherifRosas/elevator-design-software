import { Card, CardContent, Typography, Box } from '@mui/material';
import { ReactNode } from 'react';

interface InfoCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon?: ReactNode;
  color?: 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info';
  description?: string;
}

function InfoCard({ title, value, unit, icon, color = 'primary', description }: InfoCardProps) {
  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="subtitle2" color="text.secondary">
            {title}
          </Typography>
          {icon && <Box sx={{ color: `${color}.main` }}>{icon}</Box>}
        </Box>
        <Typography variant="h4" color={`${color}.main`}>
          {typeof value === 'number' ? value.toLocaleString() : value}
          {unit && <Typography component="span" variant="h6" sx={{ ml: 0.5 }}>
            {unit}
          </Typography>}
        </Typography>
        {description && (
          <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
            {description}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

export default InfoCard;

