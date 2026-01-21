import React from 'react';
import { SimulationState } from '../types';

interface ControlsProps {
  state: SimulationState;
  onDeltaXChange: (val: number) => void;
  onTogglePlay: () => void;
  onReset: () => void;
}

const Controls: React.FC<ControlsProps> = ({ state, onDeltaXChange, onTogglePlay, onReset }) => {
  const product = state.deltaX * (state.hbar / (2 * state.deltaX)); // Simplified ideal Gaussian product calculation
  
  // Real-time calculated uncertainty in Momentum for display
  // If time > 0, the position uncertainty spreads, but the momentum uncertainty stays constant for a free particle.
  // However, strictly speaking, the uncertainty PRINCIPLE relates the initial state preparation.
  // We calculate pure uncertainties based on current sigma parameter for the slider context.
  const currentDeltaP = state.hbar / (2 * state.deltaX);

  return (
    <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 shadow-xl">
      <h2 className="text-xl font-bold text-slate-100 mb-4 border-b border-slate-600 pb-2">
        Painel de Controle
      </h2>

      {/* Delta X Slider */}
      <div className="mb-6">
        <label htmlFor="deltaX" className="block text-sm font-medium text-slate-300 mb-2">
          Confinamento Espacial (<span className="font-serif italic">Δx</span>)
        </label>
        <input
          type="range"
          id="deltaX"
          min="0.2"
          max="3.0"
          step="0.1"
          value={state.deltaX}
          disabled={state.isPlaying}
          onChange={(e) => onDeltaXChange(parseFloat(e.target.value))}
          className="w-full h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer accent-cyan-500 hover:accent-cyan-400 disabled:opacity-50"
        />
        <div className="flex justify-between text-xs text-slate-400 mt-1">
          <span>Muito Confinado (Partícula)</span>
          <span>Pouco Confinado (Onda)</span>
        </div>
        <div className="mt-2 text-center text-cyan-400 font-mono font-bold">
          Δx = {state.deltaX.toFixed(2)}
        </div>
      </div>

      {/* Numerical Analysis */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-900 p-3 rounded border border-slate-700">
          <div className="text-xs text-slate-400 uppercase tracking-wide">Incerteza Momento</div>
          <div className="text-lg font-mono text-fuchsia-400">Δp ≈ {currentDeltaP.toFixed(2)}</div>
        </div>
        <div className="bg-slate-900 p-3 rounded border border-slate-700">
          <div className="text-xs text-slate-400 uppercase tracking-wide">Produto (Δx·Δp)</div>
          <div className={`text-lg font-mono ${product >= 0.5 ? 'text-green-400' : 'text-red-400'}`}>
            {product.toFixed(3)}
          </div>
          <div className="text-[10px] text-slate-500">Mínimo Teórico: 0.500 (ħ/2)</div>
        </div>
      </div>

      {/* Animation Controls */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between text-sm text-slate-300 mb-1">
          <span>Evolução Temporal (Espalhamento)</span>
          <span className="font-mono text-xs text-slate-500">t = {state.time.toFixed(1)}</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onTogglePlay}
            className={`flex-1 py-2 px-4 rounded font-semibold transition-colors ${
              state.isPlaying 
                ? 'bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30' 
                : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 hover:bg-emerald-500/30'
            }`}
          >
            {state.isPlaying ? 'Pausar' : 'Iniciar Evolução'}
          </button>
          <button
            onClick={onReset}
            className="px-4 py-2 bg-slate-700 text-slate-300 rounded hover:bg-slate-600 transition-colors border border-slate-600"
          >
            Resetar
          </button>
        </div>
        <p className="text-xs text-slate-500 mt-2">
          *Nota: Um pacote de onda livre tende a se espalhar com o tempo, aumentando sua incerteza na posição (Δx) enquanto a distribuição de momento (Δp) permanece constante.
        </p>
      </div>
    </div>
  );
};

export default Controls;