export interface DataPoint {
  x: number;
  y: number;
}

export interface SimulationState {
  deltaX: number; // The standard deviation in position (sigma)
  time: number;   // Time for the spreading animation
  isPlaying: boolean;
  mass: number;   // Arbitrary mass units
  hbar: number;   // Reduced Planck constant (set to 1 for simplicity)
}

export enum TabOption {
  SIMULATION = 'SIMULATION',
  THEORY = 'THEORY',
  AI_TUTOR = 'AI_TUTOR'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}