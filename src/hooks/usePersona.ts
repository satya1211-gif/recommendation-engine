import { useState } from 'react';
import type { Persona, PersonaInput, SessionStep } from '../types';
import { personas } from '../Data/personas';
import { products } from '../Data/products';

export const usePersona = () => {
  const [currentPersona, setCurrentPersona] = useState<Persona | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [sessionSteps, setSessionSteps] = useState<SessionStep[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [personaInput, setPersonaInput] = useState<PersonaInput>({
    name: '',
    age: '',
    traits: []
  });

  const generatePersona = async () => {
    setIsGenerating(true);
    
    // Simulate API delay for better UX
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const persona = personas[Math.floor(Math.random() * personas.length)];
    const uniqueSuggestions = generateSuggestions(persona.traits);

    setCurrentPersona(persona);
    setSuggestions(uniqueSuggestions);
    setSessionSteps([]);
    setIsGenerating(false);
  };

  const generateSuggestions = (traits: string[]): string[] => {
    const personaSuggestions: string[] = [];
    
    traits.forEach(trait => {
      const traitProducts = products[trait] || [];
      personaSuggestions.push(...traitProducts);
    });
    
    // Remove duplicates and shuffle
    return [...new Set(personaSuggestions)]
      .sort(() => Math.random() - 0.5);
  };

  const createCustomPersona = async () => {
    if (!personaInput.name.trim() || !personaInput.age || personaInput.traits.length === 0) {
      return;
    }

    setIsGenerating(true);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const persona: Persona = {
      name: personaInput.name.trim(),
      age: parseInt(personaInput.age),
      traits: personaInput.traits
    };
    
    const uniqueSuggestions = generateSuggestions(persona.traits);
    
    setCurrentPersona(persona);
    setSuggestions(uniqueSuggestions);
    setSessionSteps([]);
    setIsGenerating(false);
  };

  const updatePersonaInput = (field: keyof PersonaInput, value: string | string[]) => {
    setPersonaInput(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addTrait = (trait: string) => {
    if (trait && !personaInput.traits.includes(trait)) {
      setPersonaInput(prev => ({
        ...prev,
        traits: [...prev.traits, trait]
      }));
    }
  };

  const removeTrait = (trait: string) => {
    setPersonaInput(prev => ({
      ...prev,
      traits: prev.traits.filter(t => t !== trait)
    }));
  };

  const clearPersonaInput = () => {
    setPersonaInput({
      name: '',
      age: '',
      traits: []
    });
  };

  const simulateSession = async () => {
    if (!currentPersona) return;
    
    setIsSimulating(true);
    setSessionSteps([]);
    
    const steps: SessionStep[] = [];
    const cart: string[] = [];
    const availableProducts = suggestions.slice(0, 8); // Limit for better simulation
    
    // Start session
    steps.push({
      id: '1',
      message: `🛍️ Session started for ${currentPersona.name}`,
      type: 'info'
    });
    
    // Simulate browsing behavior
    for (let i = 0; i < 4; i++) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (availableProducts.length === 0) break;
      
      const product = availableProducts[Math.floor(Math.random() * availableProducts.length)];
      steps.push({
        id: `view-${i}`,
        message: `👀 Viewed product: ${product}`,
        type: 'info'
      });
      
      setSessionSteps([...steps]);
      
      // Decide whether to add to cart (70% chance)
      if (Math.random() > 0.3) {
        await new Promise(resolve => setTimeout(resolve, 500));
        cart.push(product);
        steps.push({
          id: `add-${i}`,
          message: `🛒 Added to cart: ${product}`,
          type: 'action'
        });
        setSessionSteps([...steps]);
      }
    }
    
    // Final session outcome
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (cart.length > 0) {
      if (Math.random() > 0.3) {
        steps.push({
          id: 'checkout',
          message: `✅ Checked out with ${cart.length} items: ${cart.join(', ')}`,
          type: 'success'
        });
      } else {
        steps.push({
          id: 'abandon',
          message: `⚠️ Abandoned cart with ${cart.length} items: ${cart.join(', ')}`,
          type: 'warning'
        });
      }
    } else {
      steps.push({
        id: 'no-purchase',
        message: '❌ No purchases made',
        type: 'warning'
      });
    }
    
    steps.push({
      id: 'end',
      message: '🏁 Session ended',
      type: 'info'
    });
    
    setSessionSteps(steps);
    setIsSimulating(false);
  };

  return {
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
  };
};