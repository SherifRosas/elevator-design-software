import { Card, CardContent, CardActions, Typography, Button, Chip, Box } from '@mui/material';
import { ElevatorDesign } from '@elevator-design/shared';
import { formatTime } from '../utils/formatters';

interface DesignCardProps {
  design: ElevatorDesign;
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

function DesignCard({ design, onView, onEdit, onDelete }: DesignCardProps) {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {design.name}
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
          <Chip label={design.buildingParameters.buildingType} size="small" />
          <Chip label={`${design.buildingParameters.numberOfFloors} floors`} size="small" />
          {design.selectedModel && (
            <Chip label={design.selectedModel.series} size="small" color="primary" />
          )}
        </Box>
        {design.trafficAnalysis && (
          <Box>
            <Typography variant="body2" color="text.secondary">
              <strong>RTT:</strong> {formatTime(design.trafficAnalysis.roundTripTime)}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              <strong>Elevators:</strong> {design.trafficAnalysis.numberOfElevatorsRequired}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              <strong>Quality:</strong> {design.trafficAnalysis.qualityOfService}
            </Typography>
          </Box>
        )}
        {design.compliance && (
          <Box sx={{ mt: 1 }}>
            <Chip
              label={design.compliance.ada?.compliant ? 'ADA Compliant' : 'ADA Issues'}
              size="small"
              color={design.compliance.ada?.compliant ? 'success' : 'error'}
              sx={{ mr: 0.5 }}
            />
            <Chip
              label={design.compliance.safety?.compliant ? 'Safety OK' : 'Safety Issues'}
              size="small"
              color={design.compliance.safety?.compliant ? 'success' : 'error'}
            />
          </Box>
        )}
      </CardContent>
      <CardActions>
        {onView && <Button size="small" onClick={onView}>View</Button>}
        {onEdit && <Button size="small" onClick={onEdit}>Edit</Button>}
        {onDelete && (
          <Button size="small" color="error" onClick={onDelete}>
            Delete
          </Button>
        )}
      </CardActions>
    </Card>
  );
}

export default DesignCard;

