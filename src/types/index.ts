export interface Persona {
  name: string;
  age: number;
  traits: string[];
}

export interface PersonaInput {
  name: string;
  age: string;
  traits: string[];
}

export interface SessionStep {
  id: string;
  message: string;
  type: 'info' | 'action' | 'success' | 'warning';
}