import { Bot, Zap } from 'lucide-react';
import PersonaGenerator from './components/PersonaGenerator';
import ProductSuggestions from './components/ProductSuggestions';
import SessionSimulation from './components/SessionSimulation';
import { usePersona } from './hooks/usePersona';

function App() {
  const {
    currentPersona,
    suggestions,
    sessionSteps,
    isGenerating,
    isSimulating,
    personaInput,
    generatePersona,
    createCustomPersona,
    updatePersonaInput,
    addTrait,
    removeTrait,
    clearPersonaInput,
    simulateSession,
  } = usePersona();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
              <Bot className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                Generative Recommendation Engine
                <Zap className="w-6 h-6 text-yellow-500" />
              </h1>
              <p className="text-gray-600 mt-1">
                Create custom personas or generate random ones, then get personalized product recommendations and simulate shopping sessions.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <PersonaGenerator
            persona={currentPersona}
            personaInput={personaInput}
            isGenerating={isGenerating}
            onGenerate={generatePersona}
            onCreateCustom={createCustomPersona}
            onUpdateInput={updatePersonaInput}
            onAddTrait={addTrait}
            onRemoveTrait={removeTrait}
            onClearInput={clearPersonaInput}
          />
          
          <ProductSuggestions
            persona={currentPersona}
            suggestions={suggestions}
          />
          
          <SessionSimulation
            persona={currentPersona}
            sessionSteps={sessionSteps}
            isSimulating={isSimulating}
            onSimulate={simulateSession}
          />
        </div>
        
        {/* Stats Footer */}
        {currentPersona && (
          <div className="mt-12 bg-white rounded-xl shadow-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{suggestions.length}</div>
                <div className="text-gray-600">Total Products</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-600">{currentPersona.traits.length}</div>
                <div className="text-gray-600">Customer Traits</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{sessionSteps.length}</div>
                <div className="text-gray-600">Session Steps</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;