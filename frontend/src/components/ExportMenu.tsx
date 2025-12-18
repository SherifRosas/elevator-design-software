import { useState } from 'react';
import {
  Menu,
  MenuItem,
  Button,
  ListItemIcon,
  ListItemText,
  Divider,
} from '@mui/material';
import {
  PictureAsPdf,
  ThreeDRotation,
  Description,
  Download,
} from '@mui/icons-material';
import { ElevatorDesign } from '@elevator-design/shared';
import { reportsAPI, bimAPI } from '../services/api';
import { downloadBlob } from '../utils/download';

interface ExportMenuProps {
  design: ElevatorDesign;
  anchorEl: HTMLElement | null;
  onClose: () => void;
}

function ExportMenu({ design, anchorEl, onClose }: ExportMenuProps) {
  const [loading, setLoading] = useState<string | null>(null);

  const handleExport = async (type: string) => {
    setLoading(type);
    try {
      switch (type) {
        case 'pdf':
          const pdfResponse = await reportsAPI.generateDesign(design);
          downloadBlob(pdfResponse.data, `elevator-design-${design.name}.pdf`);
          break;
        case 'bim':
          const bimResponse = await bimAPI.export(design);
          downloadBlob(bimResponse.data, `elevator-design-${design.name}.ifc`);
          break;
        case 'plan':
          if (design.selectedModel) {
            const planResponse = await reportsAPI.generatePlan({
              dimensions: design.selectedModel.dimensions,
              design,
            });
            downloadBlob(planResponse.data, `hoistway-plan-${design.name}.pdf`);
          }
          break;
        case 'section':
          if (design.selectedModel && design.buildingParameters) {
            const sectionResponse = await reportsAPI.generateSection({
              dimensions: design.selectedModel.dimensions,
              design,
              numberOfFloors: design.buildingParameters.numberOfFloors,
              interfloorDistance: design.buildingParameters.interfloorDistance,
            });
            downloadBlob(sectionResponse.data, `hoistway-section-${design.name}.pdf`);
          }
          break;
      }
    } catch (error: any) {
      console.error('Export error:', error);
      alert(`Failed to export ${type}: ${error.message}`);
    } finally {
      setLoading(null);
      onClose();
    }
  };

  return (
    <Menu
      anchorEl={anchorEl}
      open={Boolean(anchorEl)}
      onClose={onClose}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
    >
      <MenuItem onClick={() => handleExport('pdf')} disabled={loading === 'pdf'}>
        <ListItemIcon>
          <PictureAsPdf fontSize="small" />
        </ListItemIcon>
        <ListItemText>Export PDF Report</ListItemText>
      </MenuItem>
      <MenuItem onClick={() => handleExport('bim')} disabled={loading === 'bim' || !design.selectedModel}>
        <ListItemIcon>
          <ThreeDRotation fontSize="small" />
        </ListItemIcon>
        <ListItemText>Export BIM (IFC)</ListItemText>
      </MenuItem>
      <Divider />
      <MenuItem onClick={() => handleExport('plan')} disabled={loading === 'plan' || !design.selectedModel}>
        <ListItemIcon>
          <Description fontSize="small" />
        </ListItemIcon>
        <ListItemText>Export Hoistway Plan</ListItemText>
      </MenuItem>
      <MenuItem onClick={() => handleExport('section')} disabled={loading === 'section' || !design.selectedModel}>
        <ListItemIcon>
          <Description fontSize="small" />
        </ListItemIcon>
        <ListItemText>Export Hoistway Section</ListItemText>
      </MenuItem>
    </Menu>
  );
}

export default ExportMenu;

