import React from 'react';
import { Play, Pause, RotateCcw, Settings, Database, Zap } from 'lucide-react';
import { useStore } from '../store';

export const TrainingControls: React.FC = () => {
  const { simulation, startTraining, stopTraining, setSimulation, addDataTransformation, optimizeHyperparameters } = useStore();

  const handleReset = () => {
    setSimulation({ iteration: 0, error: 1 });
    stopTraining();
  };

  const handleAddTransformation = (type: 'normalization' | 'standardization' | 'encoding' | 'augmentation') => {
    addDataTransformation({
      type,
      config: {
        method: type === 'normalization' ? 'min-max' : 
               type === 'standardization' ? 'z-score' :
               type === 'encoding' ? 'one-hot' : 'rotation',
      },
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm">
        <button
          onClick={() => simulation.isTraining ? stopTraining() : startTraining()}
          className="flex items-center gap-2 px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700"
        >
          {simulation.isTraining ? (
            <>
              <Pause size={16} /> Pause
            </>
          ) : (
            <>
              <Play size={16} /> Start
            </>
          )}
        </button>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
        >
          <RotateCcw size={16} /> Reset
        </button>
        <button
          onClick={() => setSimulation({ autoOptimize: !simulation.autoOptimize })}
          className={`flex items-center gap-2 px-4 py-2 rounded-md ${
            simulation.autoOptimize
              ? 'text-green-700 bg-green-100 hover:bg-green-200'
              : 'text-gray-700 bg-gray-100 hover:bg-gray-200'
          }`}
        >
          <Settings size={16} />
          Auto-Optimize: {simulation.autoOptimize ? 'On' : 'Off'}
        </button>
        <button
          onClick={optimizeHyperparameters}
          className="flex items-center gap-2 px-4 py-2 text-purple-700 bg-purple-100 rounded-md hover:bg-purple-200"
        >
          <Zap size={16} />
          Optimize Now
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-white rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Hyperparameters</h3>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Learning Rate:</span>
              <span className="text-sm font-medium">{simulation.learningRate.toExponential(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Batch Size:</span>
              <span className="text-sm font-medium">{simulation.batchSize}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Optimizer:</span>
              <span className="text-sm font-medium">{simulation.optimizer.toUpperCase()}</span>
            </div>
          </div>
        </div>

        <div className="p-4 bg-white rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Data Transformations</h3>
          <div className="space-y-2">
            <button
              onClick={() => handleAddTransformation('normalization')}
              className="w-full text-left text-sm px-3 py-1.5 rounded hover:bg-gray-100"
            >
              <Database className="w-4 h-4 inline-block mr-2" />
              Add Normalization
            </button>
            <button
              onClick={() => handleAddTransformation('standardization')}
              className="w-full text-left text-sm px-3 py-1.5 rounded hover:bg-gray-100"
            >
              <Database className="w-4 h-4 inline-block mr-2" />
              Add Standardization
            </button>
            <button
              onClick={() => handleAddTransformation('encoding')}
              className="w-full text-left text-sm px-3 py-1.5 rounded hover:bg-gray-100"
            >
              <Database className="w-4 h-4 inline-block mr-2" />
              Add Encoding
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 bg-white rounded-lg shadow-sm">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Active Transformations</h3>
        <div className="space-y-2">
          {simulation.dataTransformations.map((transform) => (
            <div
              key={transform.id}
              className={`flex justify-between items-center p-2 rounded ${
                transform.status === 'completed'
                  ? 'bg-green-50 text-green-700'
                  : transform.status === 'processing'
                  ? 'bg-blue-50 text-blue-700'
                  : transform.status === 'failed'
                  ? 'bg-red-50 text-red-700'
                  : 'bg-gray-50 text-gray-700'
              }`}
            >
              <div>
                <span className="font-medium">{transform.type}</span>
                <span className="text-xs ml-2">
                  {transform.config.method}
                </span>
              </div>
              <span className="text-xs">{transform.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};