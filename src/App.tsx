import React, { useEffect } from 'react';
import { Brain } from 'lucide-react';
import { NeuralNetwork } from './components/NeuralNetwork';
import { TrainingControls } from './components/TrainingControls';
import { SecurityDashboard } from './components/SecurityDashboard';
import { MaintenanceDashboard } from './components/MaintenanceDashboard';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { useStore } from './store';
import { NeuralNetworkNode, NeuralNetworkConnection } from './types';

// Sample data for visualization
const nodes: NeuralNetworkNode[] = [
  { id: 'i1', layer: 0, index: 0, value: 0.5, activation: 'relu', learningRate: 0.001 },
  { id: 'i2', layer: 0, index: 1, value: 0.8, activation: 'relu', learningRate: 0.001 },
  { id: 'h1', layer: 1, index: 0, value: 0.4, activation: 'sigmoid', learningRate: 0.001 },
  { id: 'h2', layer: 1, index: 1, value: 0.6, activation: 'sigmoid', learningRate: 0.001 },
  { id: 'o1', layer: 2, index: 0, value: 0.3, activation: 'tanh', learningRate: 0.001 },
];

const connections: NeuralNetworkConnection[] = [
  { source: 'i1', target: 'h1', weight: 0.5, gradient: 0.1 },
  { source: 'i1', target: 'h2', weight: 0.3, gradient: -0.05 },
  { source: 'i2', target: 'h1', weight: 0.2, gradient: 0.15 },
  { source: 'i2', target: 'h2', weight: 0.8, gradient: -0.1 },
  { source: 'h1', target: 'o1', weight: 0.4, gradient: 0.2 },
  { source: 'h2', target: 'o1', weight: 0.6, gradient: -0.15 },
];

function App() {
  const { 
    simulation, 
    setSimulation, 
    security, 
    updateSecurity, 
    addSecurityLog, 
    addVulnerability, 
    fixVulnerability,
    optimizeHyperparameters,
    updateDataTransformation
  } = useStore();

  useEffect(() => {
    if (!simulation.isTraining) return;

    const interval = setInterval(() => {
      setSimulation({
        iteration: simulation.iteration + 1,
        error: Math.max(0.1, simulation.error * 0.95),
      });

      // Auto-optimize if enabled
      if (simulation.autoOptimize && simulation.iteration % 10 === 0) {
        optimizeHyperparameters();
      }

      // Process data transformations
      simulation.dataTransformations.forEach((transform) => {
        if (transform.status === 'pending') {
          updateDataTransformation(transform.id, {
            status: 'processing',
          });

          // Simulate transformation processing
          setTimeout(() => {
            updateDataTransformation(transform.id, {
              status: Math.random() > 0.1 ? 'completed' : 'failed',
              completedAt: new Date(),
              error: Math.random() > 0.1 ? undefined : 'Transformation failed',
            });
          }, Math.random() * 2000 + 1000);
        }
      });
    }, 100);

    return () => clearInterval(interval);
  }, [simulation.isTraining, simulation.iteration, simulation.autoOptimize]);

  // Simulate security monitoring and auto-repair
  useEffect(() => {
    const securityCheck = setInterval(() => {
      // Simulate random security events and vulnerabilities
      const random = Math.random();
      if (random < 0.1) {
        const threats = ['Suspicious access attempt detected', 'Unusual network activity', 'Model tampering attempt'];
        const severities: Array<'info' | 'warning' | 'critical'> = ['info', 'warning', 'critical'];
        const threatIndex = Math.floor(Math.random() * threats.length);
        const severity = severities[Math.floor(Math.random() * severities.length)];
        
        addSecurityLog(
          threats[threatIndex],
          severity,
          `Security event detected at ${new Date().toISOString()}`
        );

        // Add vulnerability
        if (severity === 'critical') {
          addVulnerability({
            type: 'security',
            severity: 'high',
            description: 'Critical security vulnerability detected',
            autoFixed: false,
          });
        }

        updateSecurity({
          lastScan: new Date(),
          threatLevel: severity === 'critical' ? 'high' : severity === 'warning' ? 'medium' : 'low',
        });
      }

      // Auto-fix vulnerabilities
      security.systemHealth.vulnerabilities.forEach((vuln) => {
        if (!vuln.autoFixed && Math.random() < 0.3) {
          fixVulnerability(vuln.id);
          addSecurityLog(
            'Vulnerability auto-fixed',
            'info',
            `Auto-repair system fixed vulnerability: ${vuln.description}`
          );
        }
      });
    }, 5000);

    return () => clearInterval(securityCheck);
  }, [security.systemHealth.vulnerabilities]);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Brain className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">
              AI Visualization Lab
            </h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Neural Network Visualization
            </h2>
            <TrainingControls />
            <div className="mt-4">
              <NeuralNetwork nodes={nodes} connections={connections} />
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SecurityDashboard />
            <MaintenanceDashboard />
          </section>

          <section className="grid grid-cols-1 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Training Progress
              </h2>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-500">
                      Error Rate
                    </span>
                    <span className="text-sm font-medium text-gray-500">
                      {(simulation.error * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${100 - simulation.error * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <PrivacyPolicy />
        </div>
      </main>
    </div>
  );
}

export default App;