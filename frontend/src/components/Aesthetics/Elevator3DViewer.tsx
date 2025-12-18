import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { Box, Paper, Typography } from '@mui/material';
import * as THREE from 'three';
import { ElevatorDimensions, AestheticDesign } from '@elevator-design/shared';

interface Elevator3DViewerProps {
  dimensions?: ElevatorDimensions;
  aesthetics?: AestheticDesign;
}

function ElevatorCar({ dimensions, aesthetics }: Elevator3DViewerProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  // Default dimensions if not provided (in meters)
  const width = dimensions?.car.width.max 
    ? (dimensions.car.width.max * 0.0254) 
    : 1.7; // meters
  const depth = dimensions?.car.depth.max 
    ? (dimensions.car.depth.max * 0.0254) 
    : 1.3; // meters
  const height = 2.4; // meters (typical elevator car height)

  // Material colors based on aesthetics
  const wallColor = aesthetics?.interior.walls.color || '#ffffff';
  const floorColor = aesthetics?.interior.floor.color || '#808080';
  const ceilingColor = aesthetics?.interior.ceiling.color || '#ffffff';

  return (
    <group>
      {/* Floor */}
      <mesh position={[0, -height / 2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[width, depth, 0.05]} />
        <meshStandardMaterial color={floorColor} />
      </mesh>

      {/* Ceiling */}
      <mesh position={[0, height / 2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[width, depth, 0.05]} />
        <meshStandardMaterial color={ceilingColor} />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 0, -depth / 2]}>
        <boxGeometry args={[width, height, 0.1]} />
        <meshStandardMaterial color={wallColor} />
      </mesh>

      {/* Left wall */}
      <mesh position={[-width / 2, 0, 0]}>
        <boxGeometry args={[0.1, height, depth]} />
        <meshStandardMaterial color={wallColor} />
      </mesh>

      {/* Right wall */}
      <mesh position={[width / 2, 0, 0]}>
        <boxGeometry args={[0.1, height, depth]} />
        <meshStandardMaterial color={wallColor} />
      </mesh>

      {/* Control panel (simplified) */}
      <mesh position={[width / 2 - 0.2, 0.5, -depth / 2 + 0.05]}>
        <boxGeometry args={[0.15, 0.3, 0.05]} />
        <meshStandardMaterial color="#333333" />
      </mesh>

      {/* Door opening (front) */}
      <mesh position={[0, 0, depth / 2]} visible={false}>
        <boxGeometry args={[width * 0.8, height * 0.9, 0.1]} />
      </mesh>
    </group>
  );
}

function Lighting() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <directionalLight position={[-5, 5, -5]} intensity={0.5} />
    </>
  );
}

function Elevator3DViewer({ dimensions, aesthetics }: Elevator3DViewerProps) {
  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>
        3D Elevator Car Visualization
      </Typography>
      <Box sx={{ width: '100%', height: '500px', border: '1px solid #ccc', borderRadius: 1 }}>
        <Canvas>
          <PerspectiveCamera makeDefault position={[3, 2, 3]} />
          <Lighting />
          <ElevatorCar dimensions={dimensions} aesthetics={aesthetics} />
          <OrbitControls enableDamping dampingFactor={0.05} />
          <gridHelper args={[10, 10]} />
        </Canvas>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        Use mouse to rotate, zoom, and pan the view
      </Typography>
    </Paper>
  );
}

export default Elevator3DViewer;


