import React, { useEffect } from 'react';
import { Activity, Cpu, MemoryStick as Memory, Wifi, ShieldAlert, CheckCircle } from 'lucide-react';
import { useStore } from '../store';

export const MaintenanceDashboard: React.FC = () => {
  const { security, runMaintenance, addSecurityLog } = useStore();

  useEffect(() => {
    const maintenanceInterval = setInterval(() => {
      runMaintenance();
      addSecurityLog(
        'Auto-maintenance completed',
        'info',
        'System health check and optimization performed'
      );
    }, 30000);

    return () => clearInterval(maintenanceInterval);
  }, []);

  const getHealthColor = (value: number, threshold: number) =>
    value < threshold ? 'text-green-600' : 'text-red-600';

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">System Health</h2>
        <Activity className="w-6 h-6 text-blue-600" />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="flex items-center gap-2">
          <Cpu className={`w-5 h-5 ${getHealthColor(security.systemHealth.cpu, 70)}`} />
          <span className="text-sm text-gray-600">
            CPU Usage: {security.systemHealth.cpu.toFixed(1)}%
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Memory className={`w-5 h-5 ${getHealthColor(security.systemHealth.memory, 80)}`} />
          <span className="text-sm text-gray-600">
            Memory: {security.systemHealth.memory.toFixed(1)}%
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Wifi className={`w-5 h-5 ${getHealthColor(security.systemHealth.networkLatency, 100)}`} />
          <span className="text-sm text-gray-600">
            Latency: {security.systemHealth.networkLatency.toFixed(0)}ms
          </span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldAlert
            className={`w-5 h-5 ${getHealthColor(security.systemHealth.errorRate, 0.5)}`}
          />
          <span className="text-sm text-gray-600">
            Error Rate: {(security.systemHealth.errorRate * 100).toFixed(2)}%
          </span>
        </div>
      </div>

      <div className="mt-4">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Active Vulnerabilities</h3>
        <div className="max-h-40 overflow-y-auto">
          {security.systemHealth.vulnerabilities.map((vuln) => (
            <div
              key={vuln.id}
              className={`p-2 mb-2 rounded text-sm ${
                vuln.autoFixed
                  ? 'bg-green-50 text-green-700'
                  : vuln.severity === 'high'
                  ? 'bg-red-50 text-red-700'
                  : vuln.severity === 'medium'
                  ? 'bg-yellow-50 text-yellow-700'
                  : 'bg-blue-50 text-blue-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="font-medium">{vuln.description}</div>
                {vuln.autoFixed && (
                  <CheckCircle className="w-4 h-4 text-green-600" />
                )}
              </div>
              <div className="text-xs opacity-75">
                {vuln.autoFixed
                  ? `Fixed: ${new Date(vuln.fixedAt!).toLocaleString()}`
                  : `Detected: ${new Date(vuln.detectedAt).toLocaleString()}`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};