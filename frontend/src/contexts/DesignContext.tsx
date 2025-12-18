import { createContext, useContext, useState, ReactNode } from 'react';
import { ElevatorDesign } from '@elevator-design/shared';

interface DesignContextType {
  currentDesign: ElevatorDesign | null;
  setCurrentDesign: (design: ElevatorDesign | null) => void;
  updateDesign: (updates: Partial<ElevatorDesign>) => void;
  clearDesign: () => void;
}

const DesignContext = createContext<DesignContextType | undefined>(undefined);

export function DesignProvider({ children }: { children: ReactNode }) {
  const [currentDesign, setCurrentDesign] = useState<ElevatorDesign | null>(null);

  const updateDesign = (updates: Partial<ElevatorDesign>) => {
    if (currentDesign) {
      setCurrentDesign({ ...currentDesign, ...updates });
    }
  };

  const clearDesign = () => {
    setCurrentDesign(null);
  };

  return (
    <DesignContext.Provider
      value={{
        currentDesign,
        setCurrentDesign,
        updateDesign,
        clearDesign,
      }}
    >
      {children}
    </DesignContext.Provider>
  );
}

export function useDesign() {
  const context = useContext(DesignContext);
  if (context === undefined) {
    throw new Error('useDesign must be used within a DesignProvider');
  }
  return context;
}

