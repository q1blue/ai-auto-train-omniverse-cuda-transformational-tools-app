import React from 'react';
import { Shield, AlertTriangle, Clock, Lock, Cpu, ShieldCheck, Zap } from 'lucide-react';
import { useStore } from '../store';

export const SecurityDashboard: React.FC = () => {
  const { security } = useStore();

  const getThreatLevelColor = (level: string) => {
    switch (level) {
      case 'low':
        return 'text-green-600';
      case 'medium':
        return 'text-yellow-600';
      case 'high':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Security Status</h2>
        <Shield className={`w-6 h-6 ${getThreatLevelColor(security.threatLevel)}`} />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="flex items-center gap-2">
          <Lock className="w-5 h-5 text-blue-600" />
          <span className="text-sm text-gray-600">
            Encryption: {security.encryptionStatus ? 'Active' : 'Inactive'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-purple-600" />
          <span className="text-sm text-gray-600">
            Quantum-Safe: {security.quantumSafeStatus ? 'Active' : 'Inactive'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-green-600" />
          <span className="text-sm text-gray-600">
            Anti-Cheat: {security.antiCheatStatus ? 'Active' : 'Inactive'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-red-600" />
          <span className="text-sm text-gray-600">
            Anti-Virus: {security.antiVirusStatus ? 'Active' : 'Inactive'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-yellow-600" />
          <span className="text-sm text-gray-600">
            Threat Level: {security.threatLevel.toUpperCase()}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-gray-600" />
          <span className="text-sm text-gray-600">
            Last Scan: {security.lastScan ? new Date(security.lastScan).toLocaleString() : 'Never'}
          </span>
        </div>
      </div>

      <div className="mt-4">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Recent Security Logs</h3>
        <div className="max-h-40 overflow-y-auto">
          {security.securityLogs.map((log, index) => (
            <div
              key={index}
              className={`p-2 mb-2 rounded text-sm ${
                log.severity === 'critical'
                  ? 'bg-red-50 text-red-700'
                  : log.severity === 'warning'
                  ? 'bg-yellow-50 text-yellow-700'
                  : 'bg-blue-50 text-blue-700'
              }`}
            >
              <div className="font-medium">{log.event}</div>
              <div className="text-xs opacity-75">
                {new Date(log.timestamp).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};