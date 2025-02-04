import { create } from 'zustand';
import { SimulationState, SecurityState, Vulnerability, DataTransformation } from './types';

interface AppState {
  simulation: SimulationState;
  security: SecurityState;
  setSimulation: (simulation: Partial<SimulationState>) => void;
  startTraining: () => void;
  stopTraining: () => void;
  updateSecurity: (security: Partial<SecurityState>) => void;
  addSecurityLog: (event: string, severity: 'info' | 'warning' | 'critical', details: string) => void;
  addVulnerability: (vulnerability: Omit<Vulnerability, 'id' | 'detectedAt'>) => void;
  fixVulnerability: (id: string) => void;
  runMaintenance: () => void;
  addDataTransformation: (transformation: Omit<DataTransformation, 'id' | 'createdAt' | 'status'>) => void;
  updateDataTransformation: (id: string, updates: Partial<DataTransformation>) => void;
  optimizeHyperparameters: () => void;
}

export const useStore = create<AppState>((set) => ({
  simulation: {
    iteration: 0,
    error: 1,
    isTraining: false,
    autoOptimize: true,
    learningRate: 0.001,
    batchSize: 32,
    epochs: 100,
    optimizer: 'adam',
    dataTransformations: [],
  },
  security: {
    encryptionStatus: true,
    lastScan: null,
    threatLevel: 'low',
    securityLogs: [],
    quantumSafeStatus: true,
    lastMaintenance: null,
    systemHealth: {
      cpu: 0,
      memory: 0,
      networkLatency: 0,
      errorRate: 0,
      vulnerabilities: [],
    },
    antiCheatStatus: true,
    antiVirusStatus: true,
  },
  setSimulation: (simulation) =>
    set((state) => ({
      simulation: { ...state.simulation, ...simulation },
    })),
  startTraining: () =>
    set((state) => ({
      simulation: { ...state.simulation, isTraining: true },
    })),
  stopTraining: () =>
    set((state) => ({
      simulation: { ...state.simulation, isTraining: false },
    })),
  updateSecurity: (security) =>
    set((state) => ({
      security: { ...state.security, ...security },
    })),
  addSecurityLog: (event, severity, details) =>
    set((state) => ({
      security: {
        ...state.security,
        securityLogs: [
          { timestamp: new Date(), event, severity, details },
          ...state.security.securityLogs,
        ].slice(0, 100),
      },
    })),
  addVulnerability: (vulnerability) =>
    set((state) => ({
      security: {
        ...state.security,
        systemHealth: {
          ...state.security.systemHealth,
          vulnerabilities: [
            ...state.security.systemHealth.vulnerabilities,
            {
              ...vulnerability,
              id: crypto.randomUUID(),
              detectedAt: new Date(),
            },
          ],
        },
      },
    })),
  fixVulnerability: (id) =>
    set((state) => ({
      security: {
        ...state.security,
        systemHealth: {
          ...state.security.systemHealth,
          vulnerabilities: state.security.systemHealth.vulnerabilities.map((v) =>
            v.id === id ? { ...v, autoFixed: true, fixedAt: new Date() } : v
          ),
        },
      },
    })),
  runMaintenance: () =>
    set((state) => {
      const now = new Date();
      return {
        security: {
          ...state.security,
          lastMaintenance: now,
          systemHealth: {
            ...state.security.systemHealth,
            cpu: Math.random() * 30,
            memory: Math.random() * 40,
            networkLatency: Math.random() * 50,
            errorRate: Math.random() * 0.1,
          },
        },
      };
    }),
  addDataTransformation: (transformation) =>
    set((state) => ({
      simulation: {
        ...state.simulation,
        dataTransformations: [
          ...state.simulation.dataTransformations,
          {
            ...transformation,
            id: crypto.randomUUID(),
            createdAt: new Date(),
            status: 'pending',
          },
        ],
      },
    })),
  updateDataTransformation: (id, updates) =>
    set((state) => ({
      simulation: {
        ...state.simulation,
        dataTransformations: state.simulation.dataTransformations.map((t) =>
          t.id === id ? { ...t, ...updates } : t
        ),
      },
    })),
  optimizeHyperparameters: () =>
    set((state) => {
      const currentError = state.simulation.error;
      const learningRateAdjustment = currentError > 0.5 ? 1.1 : 0.9;
      const batchSizeAdjustment = currentError > 0.5 ? 0.9 : 1.1;

      return {
        simulation: {
          ...state.simulation,
          learningRate: state.simulation.learningRate * learningRateAdjustment,
          batchSize: Math.max(16, Math.min(128, Math.floor(state.simulation.batchSize * batchSizeAdjustment))),
        },
      };
    }),
}));