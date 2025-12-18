import { useState } from 'react';
import { Box, Stepper, Step, StepLabel } from '@mui/material';
import BuildingParameters from '../components/Planning/BuildingParameters';
import TrafficAnalysis from '../components/Planning/TrafficAnalysis';
import { BuildingParameters as BuildingParamsType, TrafficAnalysisResult } from '@elevator-design/shared';

const steps = ['Building Parameters', 'Traffic Analysis', 'Product Selection'];

function Planning() {
  const [activeStep, setActiveStep] = useState(0);
  const [buildingParams, setBuildingParams] = useState<BuildingParamsType | null>(null);
  const [trafficAnalysis, setTrafficAnalysis] = useState<TrafficAnalysisResult | null>(null);

  const handleBuildingParamsNext = (params: BuildingParamsType) => {
    setBuildingParams(params);
    setActiveStep(1);
  };

  const handleTrafficAnalysisNext = (analysis: TrafficAnalysisResult) => {
    setTrafficAnalysis(analysis);
    setActiveStep(2);
  };

  return (
    <Box>
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {activeStep === 0 && (
        <BuildingParameters
          onNext={handleBuildingParamsNext}
          initialValues={buildingParams || undefined}
        />
      )}

      {activeStep === 1 && buildingParams && (
        <TrafficAnalysis
          buildingParams={buildingParams}
          onNext={handleTrafficAnalysisNext}
        />
      )}

      {activeStep === 2 && (
        <Box>
          <h2>Product Selection</h2>
          <p>Product selection will be implemented next...</p>
        </Box>
      )}
    </Box>
  );
}

export default Planning;


