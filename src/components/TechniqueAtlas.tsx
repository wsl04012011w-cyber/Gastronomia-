import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { TECHNIQUES } from '../data/gastronomyData';

function formatQuantity(value: number, unit: 'g' | 'ml' | 'un'): string {
  if (value >= 100) {
    return `${Math.round(value)} ${unit}`;
  }
  if (value >= 10) {
    return `${Number(value.toFixed(1))} ${unit}`;
  }
  return `${Number(value.toFixed(1))} ${unit}`;
}

export function TechniqueAtlas() {
  const [selectedId, setSelectedId] = useState<string>(TECHNIQUES[0].id);
  const activeTechnique = TECHNIQUES.find((t) => t.id === selectedId) ?? TECHNIQUES[0];

  const [baseAmount, setBaseAmount] = useState<number>(activeTechnique.defaultBaseAmount);

  const handleSelectTechnique = (techniqueId: string) => {
    const next = TECHNIQUES.find((t) => t.id === techniqueId);
    if (!next) return;
    setSelectedId(next.id);
    setBaseAmount(next.defaultBaseAmount);
  };

  const handleScaleMultiplier = (multiplier: number) => {
    const scaled = Math.round(activeTechnique.defaultBaseAmount * multiplier);
    const clamped = Math.max(activeTechnique.minBase, Math.min(activeTechnique.maxBase, scaled));
    setBaseAmount(clamped);
  };

  const currentMultiplier = Number((baseAmount / activeTechnique.defaultBaseAmount).toFixed(2));

  return (
    <section id="tecnicas" className="py-20 border-t border-stone-200 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[#14532D] tracking-wide mb-2">
            Atlas de Bancada · Proporções Aferidas
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#141413] leading-tight">
            Técnicas Fundamentais e Calculadora de Proporções
          </h2>
          <p className="mt-3 text-base text-stone-600 leading-relaxed">
            Selecione uma técnica de base e ajuste o peso do ingrediente principal para recalcular
            automaticamente todas as proporções em gramas ou mililitros.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left index column */}
          <div className="lg:col-span-4 border border-stone-200 rounded-md divide-y divide-stone-200 bg-[#FAFAF9]">
            {TECHNIQUES.map((technique) => {
              const isSelected = technique.id === activeTechnique.id;
              return (
                <button
                  key={technique.id}
                  type="button"
                  onClick={() => handleSelectTechnique(technique.id)}
                  className={`w-full text-left px-5 py-4 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#14532D] ${
                    isSelected
                      ? 'bg-white text-[#141413]'
                      : 'text-stone-600 hover:bg-stone-100/70 hover:text-[#141413]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-serif text-lg font-semibold">
                      <span className="font-mono text-xs font-normal text-stone-400 mr-2 tabular-nums">
                        {technique.index}.
                      </span>
                      {technique.title}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-xs text-stone-500">
                    <span className={isSelected ? 'text-[#14532D] font-medium' : ''}>
                      {technique.discipline}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{technique.tempRange}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right calculator & checkpoints */}
          <div className="lg:col-span-8 border border-stone-200 rounded-md bg-[#FAFAF9] p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-stone-200">
              <div>
                <div className="flex items-center gap-2 text-xs text-stone-500 mb-2">
                  <span className="text-[#14532D] font-medium">{activeTechnique.discipline}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeTechnique.restingTime}</span>
                </div>
                <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#141413]">
                  {activeTechnique.index}. {activeTechnique.title}
                </h3>
                <p className="mt-2 text-sm text-stone-600 leading-relaxed max-w-xl">
                  {activeTechnique.summary}
                </p>
              </div>
              <div className="shrink-0 text-left md:text-right">
                <span className="block text-xs text-stone-500">Janela Térmica</span>
                <span className="font-mono text-sm font-medium text-[#141413] tabular-nums">
                  {activeTechnique.tempRange}
                </span>
              </div>
            </div>

            {/* Base amount controls */}
            <div className="py-6 border-b border-stone-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <label
                  htmlFor="base-amount-range"
                  className="text-sm font-medium text-[#141413]"
                >
                  Base: {activeTechnique.baseLabel}
                </label>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 p-1 bg-stone-200/70 rounded-md">
                    {[0.5, 1, 2, 3].map((mult) => {
                      const isCurrent = Math.abs(currentMultiplier - mult) < 0.02;
                      return (
                        <button
                          key={mult}
                          type="button"
                          onClick={() => handleScaleMultiplier(mult)}
                          className={`px-2.5 py-1 text-xs font-mono tabular-nums rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                            isCurrent
                              ? 'bg-white text-[#141413] shadow-xs font-medium'
                              : 'text-stone-600 hover:text-[#141413]'
                          }`}
                        >
                          {mult}×
                        </button>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={() => setBaseAmount(activeTechnique.defaultBaseAmount)}
                    aria-label="Restaurar proporção padrão"
                    className="h-9 px-3 flex items-center gap-1.5 text-xs font-medium text-stone-600 hover:text-[#141413] bg-white border border-stone-200 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Restaurar</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <input
                  id="base-amount-range"
                  type="range"
                  min={activeTechnique.minBase}
                  max={activeTechnique.maxBase}
                  step={activeTechnique.stepBase}
                  value={baseAmount}
                  onChange={(e) => setBaseAmount(Number(e.target.value))}
                  className="w-full accent-[#14532D] cursor-pointer h-2"
                />
                <div className="shrink-0 min-w-[96px] text-right font-mono text-lg font-medium text-[#14532D] tabular-nums">
                  {baseAmount} {activeTechnique.baseUnit}
                </div>
              </div>
            </div>

            {/* Proportional formula table */}
            <div className="py-6 border-b border-stone-200">
              <h4 className="text-xs font-medium text-stone-500 tracking-wide mb-3">
                Fórmula Calculada
              </h4>
              <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-stone-200 text-xs text-stone-500">
                      <th className="py-2.5 px-4 font-medium">Insumo</th>
                      <th className="py-2.5 px-4 font-medium text-right">Quantidade</th>
                      <th className="py-2.5 px-4 font-medium hidden sm:table-cell">Observação de Bancada</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 text-sm">
                    <tr className="bg-stone-50/70">
                      <td className="py-3 px-4 font-medium text-[#141413]">
                        {activeTechnique.baseLabel} (Base)
                      </td>
                      <td className="py-3 px-4 text-right font-mono font-medium text-[#14532D] tabular-nums whitespace-nowrap">
                        {baseAmount} {activeTechnique.baseUnit}
                      </td>
                      <td className="py-3 px-4 text-xs text-stone-500 hidden sm:table-cell">
                        Referência 100% da formulação
                      </td>
                    </tr>
                    {activeTechnique.ratios.map((item) => (
                      <tr key={item.name}>
                        <td className="py-3 px-4 text-stone-800">{item.name}</td>
                        <td className="py-3 px-4 text-right font-mono font-medium text-[#141413] tabular-nums whitespace-nowrap">
                          {formatQuantity(baseAmount * item.ratioPerBase, item.unit)}
                        </td>
                        <td className="py-3 px-4 text-xs text-stone-500 hidden sm:table-cell">
                          {item.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Sensory checkpoints & pitfall */}
            <div className="pt-6 grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-7">
                <h4 className="text-xs font-medium text-stone-500 tracking-wide mb-2.5">
                  Pontos de Controle Sensorial
                </h4>
                <ul className="space-y-2 text-sm text-stone-700 leading-relaxed">
                  {activeTechnique.checkpoints.map((cp, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-stone-400 mt-0.5 tabular-nums">
                        0{index + 1}
                      </span>
                      <span>{cp}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-5 p-4 bg-white border border-stone-200 rounded-md">
                <h4 className="text-xs font-medium text-stone-500 tracking-wide mb-1.5">
                  Erro Crítico a Evitar
                </h4>
                <p className="text-sm text-stone-700 leading-relaxed">{activeTechnique.pitfall}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
