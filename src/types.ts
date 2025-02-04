export interface NeuralNetworkNode {
  id: string;
  layer: number;
  index: number;
  value: number;
  activation?: 'relu' | 'sigmoid' | 'tanh';
  learningRate?: number;
}

export interface NeuralNetworkConnection {
  source: string;
  target: string;
  weight: number;
  gradient?: number;
}

export interface MindMapNode {
  id: string;
  title: string;
  children: MindMapNode[];
}

export interface SimulationState {
  iteration: number;
  error: number;
  isTraining: boolean;
  autoOptimize: boolean;
  learningRate: number;
  batchSize: number;
  epochs: number;
  optimizer: 'adam' | 'sgd' | 'rmsprop';
  dataTransformations: DataTransformation[];
}

export interface SecurityState {
  encryptionStatus: boolean;
  lastScan: Date | null;
  threatLevel: 'low' | 'medium' | 'high';
  securityLogs: SecurityLog[];
  quantumSafeStatus: boolean;
  lastMaintenance: Date | null;
  systemHealth: SystemHealth;
  antiCheatStatus: boolean;
  antiVirusStatus: boolean;
}

export interface SecurityLog {
  timestamp: Date;
  event: string;
  severity: 'info' | 'warning' | 'critical';
  details: string;
}

export interface SystemHealth {
  cpu: number;
  memory: number;
  networkLatency: number;
  errorRate: number;
  vulnerabilities: Vulnerability[];
}

export interface Vulnerability {
  id: string;
  type: 'security' | 'performance' | 'integrity';
  severity: 'low' | 'medium' | 'high';
  description: string;
  autoFixed: boolean;
  detectedAt: Date;
  fixedAt?: Date;
}

export interface DataTransformation {
  id: string;
  type: 'normalization' | 'standardization' | 'encoding' | 'augmentation';
  status: 'pending' | 'processing' | 'completed' | 'failed';
  config: {
    method?: string;
    params?: Record<string, any>;
  };
  createdAt: Date;
  completedAt?: Date;
  error?: string;
}