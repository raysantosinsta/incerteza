import React, { useState, useEffect, useMemo, useCallback } from 'react';
import WaveGraph from './components/WaveGraph';
import Controls from './components/Controls';
import InfoPanel from './components/InfoPanel';
import AIChat from './components/AIChat';
import { SimulationState, DataPoint, TabOption } from './types';

const INITIAL_STATE: SimulationState = {
  deltaX: 0.5, // Initial sigma
  time: 0,
  isPlaying: false,
  mass: 1,
  hbar: 1
};

const App: React.FC = () => {
  const [simState, setSimState] = useState<SimulationState>(INITIAL_STATE);
  const [activeTab, setActiveTab] = useState<TabOption>(TabOption.SIMULATION);

  // Physics Logic: Gaussian Wave Packet
  // Psi(x) ~ exp(-x^2 / 4*sigma^2) -> Prob ~ exp(-x^2 / 2*sigma^2)
  // Fourier Transform -> Phi(p) ~ exp(-p^2 * sigma^2 / hbar^2) -> Prob ~ exp(-2*p^2 * sigma^2 / hbar^2)

  // Memoize data generation for performance
  const chartData = useMemo(() => {
    const { deltaX, time, hbar, mass } = simState;
    const initialSigma = deltaX;
    
    // Time evolution of the width (spreading of the wave packet)
    // sigma(t) = sigma(0) * sqrt(1 + (hbar * t / (2 * mass * sigma(0)^2))^2)
    const timeFactor = (hbar * time) / (2 * mass * initialSigma * initialSigma);
    const currentSigmaX = initialSigma * Math.sqrt(1 + timeFactor * timeFactor);
    
    // Momentum width remains constant for a free particle
    const currentSigmaP = hbar / (2 * initialSigma);

    const positionData: DataPoint[] = [];
    const momentumData: DataPoint[] = [];
    
    const rangeX = 10;
    const steps = 100;
    
    for (let i = 0; i <= steps; i++) {
      // Linear interpolation from -rangeX to rangeX
      const x = -rangeX + (i * (2 * rangeX)) / steps;
      
      // Calculate Probability Density in Position Space: |Psi(x)|^2
      // Using Gaussian: (1 / (sigma * sqrt(2pi))) * exp(-x^2 / (2 * sigma^2))
      // Normalized roughly for visualization height
      const yPos = Math.exp(-(x * x) / (2 * currentSigmaX * currentSigmaX));
      positionData.push({ x, y: yPos });

      // Momentum space (reuse iterator variable x as p)
      const p = x; 
      // Calculate Probability Density in Momentum Space: |Phi(p)|^2
      // Standard deviation in p is sigmaP
      const yMom = Math.exp(-(p * p) / (2 * currentSigmaP * currentSigmaP));
      momentumData.push({ x: p, y: yMom });
    }

    return { 
      positionData, 
      momentumData,
      currentSigmaX,
      currentSigmaP 
    };
  }, [simState.deltaX, simState.time, simState.hbar, simState.mass]);

  // Animation Loop
  useEffect(() => {
    let animationFrameId: number;
    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      if (simState.isPlaying) {
        const dt = (currentTime - lastTime) / 1000; // seconds
        lastTime = currentTime;
        
        // Speed factor for visualization
        const speed = 2.0; 
        
        setSimState(prev => ({
          ...prev,
          time: prev.time + dt * speed
        }));
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    if (simState.isPlaying) {
      lastTime = performance.now();
      animationFrameId = requestAnimationFrame(animate);
    }

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [simState.isPlaying]);

  const handleDeltaXChange = useCallback((newDeltaX: number) => {
    setSimState(prev => ({ ...prev, deltaX: newDeltaX, time: 0, isPlaying: false }));
  }, []);

  const handleTogglePlay = useCallback(() => {
    setSimState(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
  }, []);

  const handleReset = useCallback(() => {
    setSimState(INITIAL_STATE);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="bg-slate-950 border-b border-slate-800 p-4 sticky top-0 z-20 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-cyan-500/20">
               ħ
             </div>
             <div>
               <h1 className="text-xl font-bold text-slate-100 tracking-tight">Simulador de Incerteza</h1>
               <p className="text-xs text-slate-400">Princípio de Heisenberg Interativo</p>
             </div>
          </div>
          
          <nav className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
            {[
              { id: TabOption.SIMULATION, label: 'Simulação' },
              { id: TabOption.THEORY, label: 'Teoria' },
              { id: TabOption.AI_TUTOR, label: 'Tutor IA' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-sm font-medium rounded transition-all ${
                  activeTab === tab.id 
                    ? 'bg-slate-700 text-white shadow' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-6 max-w-7xl mx-auto w-full">
        
        {activeTab === TabOption.SIMULATION && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
            {/* Left Column: Graphs */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              {/* Position Graph */}
              <div className="h-[300px]">
                <WaveGraph 
                  data={chartData.positionData}
                  title="Distribuição de Posição |ψ(x)|²"
                  xLabel="Posição (x)"
                  yLabel="Probabilidade"
                  color="#06b6d4" // Cyan-500
                  domainX={[-10, 10]}
                  uncertaintyValue={chartData.currentSigmaX}
                  uncertaintyLabel="Δx"
                />
              </div>

              {/* Momentum Graph */}
              <div className="h-[300px]">
                <WaveGraph 
                  data={chartData.momentumData}
                  title="Distribuição de Momento |φ(p)|²"
                  xLabel="Momento (p)"
                  yLabel="Probabilidade"
                  color="#d946ef" // Fuchsia-500
                  domainX={[-10, 10]}
                  uncertaintyValue={chartData.currentSigmaP}
                  uncertaintyLabel="Δp"
                />
              </div>
            </div>

            {/* Right Column: Controls */}
            <div className="lg:col-span-4 flex flex-col gap-6">
               <Controls 
                 state={simState}
                 onDeltaXChange={handleDeltaXChange}
                 onTogglePlay={handleTogglePlay}
                 onReset={handleReset}
               />

               <div className="bg-gradient-to-br from-indigo-900 to-slate-900 p-6 rounded-lg border border-indigo-500/30">
                 <h3 className="font-bold text-indigo-300 mb-2">Observação Didática</h3>
                 <p className="text-sm text-indigo-100/80 leading-relaxed">
                   Tente <strong>reduzir</strong> o Δx no controle acima. Observe como o gráfico rosa (Momento) se alarga imediatamente.
                   <br/><br/>
                   Isso demonstra que localizar a partícula no espaço torna sua velocidade (momento) indefinida.
                 </p>
               </div>
            </div>
          </div>
        )}

        {activeTab === TabOption.THEORY && (
          <div className="max-w-4xl mx-auto">
            <InfoPanel />
          </div>
        )}

        {activeTab === TabOption.AI_TUTOR && (
          <div className="max-w-3xl mx-auto">
            <AIChat />
          </div>
        )}

      </main>

      <footer className="bg-slate-950 border-t border-slate-800 py-6 mt-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>Desenvolvido para ensino de Física Moderna.</p>
          <p className="mt-1 opacity-60">Visualização baseada em Pacotes de Onda Gaussianos.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;