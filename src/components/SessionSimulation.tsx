import React from 'react';
import { Play, Activity } from 'lucide-react';
import type { Persona } from '../types';
import type { SessionStep } from '../types';

interface SessionSimulationProps {
  persona: Persona | null;
  sessionSteps: SessionStep[];
  isSimulating: boolean;
  onSimulate: () => void;
}

const SessionSimulation: React.FC<SessionSimulationProps> = ({
  persona,
  sessionSteps,
  isSimulating,
  onSimulate,
}) => {
  const getStepIcon = (type: string) => {
    switch (type) {
      case 'success': return '✅';
      case 'warning': return '⚠️';
      case 'action': return '🛒';
      default: return '👀';
    }
  };

  const getStepColor = (type: string) => {
    switch (type) {
      case 'success': return 'border-green-200 bg-green-50';
      case 'warning': return 'border-orange-200 bg-orange-50';
      case 'action': return 'border-blue-200 bg-blue-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 transition-all duration-300 hover:shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-orange-100 rounded-lg">
          <Activity className="w-6 h-6 text-orange-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-800">Session Simulation</h3>
      </div>
      
      <p className="text-gray-600 mb-6">
        Simulate a complete shopping session with realistic customer behavior patterns.
      </p>
      
      <button
        onClick={onSimulate}
        disabled={!persona || isSimulating}
        className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 group disabled:cursor-not-allowed"
      >
        {isSimulating ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            Simulating Session...
          </>
        ) : (
          <>
            <Play className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            {persona ? 'Simulate Shopping Session' : 'Generate Persona First'}
          </>
        )}
      </button>
      
      {sessionSteps.length > 0 && (
        <div className="mt-6 space-y-3 max-h-80 overflow-y-auto custom-scrollbar">
          <h4 className="font-semibold text-gray-800 flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Session Timeline
          </h4>
          {sessionSteps.map((step, index) => (
            <div
              key={step.id}
              className={`p-4 rounded-lg border transition-all duration-300 ${getStepColor(step.type)} animate-slide-in`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">{getStepIcon(step.type)}</span>
                <span className="text-gray-700 font-medium">{step.message}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SessionSimulation;