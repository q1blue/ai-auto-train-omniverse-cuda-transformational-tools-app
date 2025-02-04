import React from 'react';
import { FileText, Shield, Lock, Eye } from 'lucide-react';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center gap-2 mb-6">
        <FileText className="w-6 h-6 text-blue-600" />
        <h2 className="text-lg font-semibold text-gray-900">Privacy Policy</h2>
      </div>

      <div className="space-y-6 text-gray-600">
        <section>
          <h3 className="flex items-center gap-2 text-gray-900 font-medium mb-2">
            <Shield className="w-4 h-4" /> Data Protection
          </h3>
          <p className="text-sm">
            All neural network training data and user information is encrypted using industry-standard
            protocols. We implement state-of-the-art security measures to protect against unauthorized
            access and data breaches.
          </p>
        </section>

        <section>
          <h3 className="flex items-center gap-2 text-gray-900 font-medium mb-2">
            <Lock className="w-4 h-4" /> Data Usage
          </h3>
          <p className="text-sm">
            Training data is used solely for the purpose of improving model performance. No personal
            information is collected or stored beyond what is necessary for the application's core
            functionality.
          </p>
        </section>

        <section>
          <h3 className="flex items-center gap-2 text-gray-900 font-medium mb-2">
            <Eye className="w-4 h-4" /> Transparency
          </h3>
          <p className="text-sm">
            Users have full visibility into the training process and data usage. All security events
            are logged and accessible through the security dashboard.
          </p>
        </section>

        <div className="text-xs text-gray-500 mt-4">
          Last updated: {new Date().toLocaleDateString()}
        </div>
      </div>
    </div>
  );
};