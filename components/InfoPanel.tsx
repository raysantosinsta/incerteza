import React from 'react';

const InfoPanel: React.FC = () => {
  return (
    <div className="space-y-6 text-slate-300 leading-relaxed">
      <section className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <span className="text-cyan-400">?</span> O que é o Princípio da Incerteza?
        </h2>
        <p className="mb-4">
          O Princípio da Incerteza de Heisenberg, formulado em 1927, estabelece um limite fundamental na precisão com que certos pares de propriedades físicas, como <strong>posição (x)</strong> e <strong>momento (p)</strong>, podem ser conhecidos.
        </p>
        <div className="bg-slate-900 p-4 rounded-lg border-l-4 border-cyan-500 my-4 text-center">
          <p className="text-2xl font-serif text-white mb-2">Δx · Δp ≥ ħ / 2</p>
          <p className="text-sm text-slate-400">
            Onde <strong>ħ</strong> (h-cortado) é a constante de Planck reduzida (~1.054 × 10⁻³⁴ J·s).
          </p>
        </div>
        <p>
          Isso significa que quanto mais precisamente você conhece a posição de uma partícula (menor Δx), menos precisamente você pode conhecer seu momento (maior Δp), e vice-versa.
        </p>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
          <h3 className="text-xl font-bold text-white mb-3 text-fuchsia-400">Não é um Erro de Medição</h3>
          <p className="text-sm">
            Muitas pessoas pensam que a incerteza ocorre porque nossos instrumentos são imperfeitos ou porque a medição "perturba" a partícula. Embora a perturbação exista, o Princípio da Incerteza é algo mais profundo: <strong>é uma propriedade intrínseca da natureza ondulatória da matéria.</strong> Mesmo com instrumentos perfeitos, a incerteza persistiria.
          </p>
        </div>
        
        <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
          <h3 className="text-xl font-bold text-white mb-3 text-emerald-400">A Analogia do Som</h3>
          <p className="text-sm">
            Pense em uma onda sonora.
            <br/><br/>
            1. Um <strong>som curto</strong> (como um estalo) tem uma posição no tempo bem definida, mas não tem uma frequência (nota musical) clara.
            <br/>
            2. Um <strong>som longo</strong> (tom puro) tem uma frequência muito precisa, mas é difícil dizer exatamente "onde" ele está no tempo.
            <br/><br/>
            Na física quântica, a Posição é análoga ao "instante do som" e o Momento é análogo à "frequência".
          </p>
        </div>
      </section>

      <section className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
        <h3 className="text-xl font-bold text-white mb-3">Conexão Matemática: Transformada de Fourier</h3>
        <p className="mb-3">
          Matematicamente, a função de onda da posição <span className="font-serif italic">ψ(x)</span> e a função de onda do momento <span className="font-serif italic">φ(p)</span> são Transformadas de Fourier uma da outra.
        </p>
        <p>
          Uma função estreita em um domínio (como o espaço) resulta necessariamente em uma função larga no outro domínio (frequência/momento). Esta é uma propriedade matemática inevitável das ondas, que gera a desigualdade de Heisenberg.
        </p>
      </section>
    </div>
  );
};

export default InfoPanel;