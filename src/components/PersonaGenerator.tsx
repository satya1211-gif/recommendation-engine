import React, { useState } from 'react';
import { User, Sparkles, Plus, X, UserPlus } from 'lucide-react';
import type { Persona, PersonaInput } from '../types';

interface PersonaGeneratorProps {
  persona: Persona | null;
  personaInput: PersonaInput;
  isGenerating: boolean;
  onGenerate: () => void;
  onCreateCustom: () => void;
  onUpdateInput: (field: keyof PersonaInput, value: string | string[]) => void;
  onAddTrait: (trait: string) => void;
  onRemoveTrait: (trait: string) => void;
  onClearInput: () => void;
}

const availableTraits = [
  'tech-savvy', 'fitness', 'budget-conscious', 'foodie', 'middle-income',
  'cooking', 'luxury-seeker', 'fashion', 'urban lifestyle', 'gamer',
  'mid-income', 'electronics', 'student'
];

const PersonaGenerator: React.FC<PersonaGeneratorProps> = ({
  persona,
  personaInput,
  isGenerating,
  onGenerate,
  onCreateCustom,
  onUpdateInput,
  onAddTrait,
  onRemoveTrait,
  onClearInput,
}) => {
  const [activeTab, setActiveTab] = useState<'random' | 'custom'>('random');
  const [newTrait, setNewTrait] = useState('');

  const handleAddCustomTrait = () => {
    if (newTrait.trim()) {
      onAddTrait(newTrait.trim().toLowerCase());
      setNewTrait('');
    }
  };

  const isCustomPersonaValid = personaInput.name.trim() && 
                              personaInput.age && 
                              personaInput.traits.length > 0;

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 transition-all duration-300 hover:shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-100 rounded-lg">
          <User className="w-6 h-6 text-blue-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-800">Persona Generator</h3>
      </div>
      
      {/* Tab Navigation */}
      <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('random')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
            activeTab === 'random'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          Random Persona
        </button>
        <button
          onClick={() => setActiveTab('custom')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
            activeTab === 'custom'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          Custom Persona
        </button>
      </div>

      {activeTab === 'random' ? (
        <div>
          <p className="text-gray-600 mb-6">
            Generate a random customer persona with predefined traits and characteristics.
          </p>
          
          <button
            onClick={onGenerate}
            disabled={isGenerating}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 group"
          >
            {isGenerating ? (
              <>
                <Sparkles className="w-5 h-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform duration-200" />
                Generate Random Persona
              </>
            )}
          </button>
        </div>
      ) : (
        <div>
          <p className="text-gray-600 mb-6">
            Create a custom persona by entering specific details and traits.
          </p>
          
          <div className="space-y-4 mb-6">
            {/* Name Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name
              </label>
              <input
                type="text"
                value={personaInput.name}
                onChange={(e) => onUpdateInput('name', e.target.value)}
                placeholder="Enter persona name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            {/* Age Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Age
              </label>
              <input
                type="number"
                value={personaInput.age}
                onChange={(e) => onUpdateInput('age', e.target.value)}
                placeholder="Enter age"
                min="1"
                max="100"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            {/* Traits Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Traits
              </label>
              
              {/* Selected Traits */}
              {personaInput.traits.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {personaInput.traits.map((trait, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                    >
                      {trait.replace('-', ' ')}
                      <button
                        onClick={() => onRemoveTrait(trait)}
                        className="hover:bg-blue-200 rounded-full p-0.5 transition-colors duration-200"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {/* Available Traits */}
              <div className="grid grid-cols-2 gap-2 mb-3">
                {availableTraits
                  .filter(trait => !personaInput.traits.includes(trait))
                  .map((trait) => (
                    <button
                      key={trait}
                      onClick={() => onAddTrait(trait)}
                      className="text-left px-3 py-2 text-sm border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 flex items-center gap-2"
                    >
                      <Plus className="w-3 h-3 text-gray-400" />
                      {trait.replace('-', ' ')}
                    </button>
                  ))}
              </div>

              {/* Custom Trait Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTrait}
                  onChange={(e) => setNewTrait(e.target.value)}
                  placeholder="Add custom trait"
                  className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  onKeyPress={(e) => e.key === 'Enter' && handleAddCustomTrait()}
                />
                <button
                  onClick={handleAddCustomTrait}
                  disabled={!newTrait.trim()}
                  className="px-3 py-2 bg-gray-100 hover:bg-gray-200 disabled:bg-gray-50 disabled:text-gray-400 text-gray-600 rounded-lg transition-all duration-200"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onCreateCustom}
              disabled={!isCustomPersonaValid || isGenerating}
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 group"
            >
              {isGenerating ? (
                <>
                  <Sparkles className="w-5 h-5 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <UserPlus className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                  Create Persona
                </>
              )}
            </button>
            
            <button
              onClick={onClearInput}
              className="px-4 py-3 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-all duration-200"
            >
              Clear
            </button>
          </div>
        </div>
      )}
      
      {persona && !isGenerating && (
        <div className="mt-6 p-6 bg-gray-50 rounded-lg border border-gray-200 animate-fade-in">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-700">Name:</span>
              <span className="text-gray-900 font-semibold">{persona.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-700">Age:</span>
              <span className="text-gray-900">{persona.age}</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="font-medium text-gray-700 mt-1">Traits:</span>
              <div className="flex flex-wrap gap-2">
                {persona.traits.map((trait, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                  >
                    {trait.replace('-', ' ')}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PersonaGenerator;