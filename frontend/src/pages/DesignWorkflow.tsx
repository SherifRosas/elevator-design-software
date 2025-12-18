import { useState } from 'react';
import { Box, Stepper, Step, StepLabel, Paper, Typography, Button } from '@mui/material';
import BuildingParameters from '../components/Planning/BuildingParameters';
import TrafficAnalysis from '../components/Planning/TrafficAnalysis';
import ProductSelector from '../components/Products/ProductSelector';
import ComplianceChecker from '../components/Compliance/ComplianceChecker';
import Elevator3DViewer from '../components/Aesthetics/Elevator3DViewer';
import { BuildingParameters as BuildingParamsType, TrafficAnalysisResult, ElevatorModel, ElevatorDesign } from '@elevator-design/shared';

const steps = [
  'Building Parameters',
  'Traffic Analysis',
  'Product Selection',
  'Compliance Check',
  'Aesthetics',
  'Review & Export',
];

function DesignWorkflow() {
  const [activeStep, setActiveStep] = useState(0);
  const [design, setDesign] = useState<Partial<ElevatorDesign>>({});

  const handleBuildingParamsNext = (params: BuildingParamsType) => {
    setDesign(prev => ({ ...prev, buildingParameters: params }));
    setActiveStep(1);
  };

  const handleTrafficAnalysisNext = (analysis: TrafficAnalysisResult) => {
    setDesign(prev => ({ ...prev, trafficAnalysis: analysis }));
    setActiveStep(2);
  };

  const handleProductSelect = (product: ElevatorModel) => {
    setDesign(prev => ({ ...prev, selectedModel: product }));
    setActiveStep(3);
  };

  const handleComplianceNext = () => {
    setActiveStep(4);
  };

  const handleAestheticsNext = () => {
    setActiveStep(5);
  };

  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Elevator Design Workflow
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Complete workflow for designing your elevator system
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Paper>

      <Box sx={{ mb: 3 }}>
        {activeStep === 0 && (
          <BuildingParameters
            onNext={handleBuildingParamsNext}
            initialValues={design.buildingParameters}
          />
        )}

        {activeStep === 1 && design.buildingParameters && (
          <TrafficAnalysis
            buildingParams={design.buildingParameters}
            onNext={handleTrafficAnalysisNext}
          />
        )}

        {activeStep === 2 && (
          <ProductSelector
            onSelect={handleProductSelect}
            initialCriteria={{
              buildingType: design.buildingParameters?.buildingType,
              numberOfFloors: design.buildingParameters?.numberOfFloors,
              requiredCapacity: design.trafficAnalysis?.averagePassengersPerTrip
                ? Math.ceil(design.trafficAnalysis.averagePassengersPerTrip)
                : 13,
              requiredSpeed: 200,
            }}
          />
        )}

        {activeStep === 3 && design.selectedModel && (
          <Box>
            <ComplianceChecker design={design as ElevatorDesign} />
            <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
              <Button variant="contained" onClick={handleComplianceNext}>
                Continue to Aesthetics
              </Button>
            </Box>
          </Box>
        )}

        {activeStep === 4 && design.selectedModel && (
          <Box>
            <Elevator3DViewer
              dimensions={design.selectedModel.dimensions}
              aesthetics={design.aesthetics}
            />
            <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
              <Button variant="contained" onClick={handleAestheticsNext}>
                Review & Export
              </Button>
            </Box>
          </Box>
        )}

        {activeStep === 5 && (
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              Design Summary
            </Typography>
            <Typography variant="body1" paragraph>
              Your elevator design is complete! You can now generate reports and export your design.
            </Typography>
            <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
              <Button variant="contained" size="large">
                Generate Report
              </Button>
              <Button variant="outlined" size="large">
                Export BIM
              </Button>
              <Button variant="outlined" size="large">
                Export Drawings
              </Button>
            </Box>
          </Paper>
        )}
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Button
          disabled={activeStep === 0}
          onClick={handleBack}
        >
          Back
        </Button>
      </Box>
    </Box>
  );
}

export default DesignWorkflow;

