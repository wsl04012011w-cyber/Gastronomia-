import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { INGREDIENTS, type SeasonName } from '../data/gastronomyData';
import { IngredientSvg } from './IngredientSvg';

const SEASONS: SeasonName[] = ['Todas', 'Primavera', 'Verão', 'Outono', 'Inverno'];

export function IngredientAtlas() {
  const [selectedSeason, setSelectedSeason] = useState<SeasonName>('Todas');
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState<string>(INGREDIENTS[0].id);

  const filteredIngredients = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return INGREDIENTS.filter((item) => {
      const matchesSeason = selectedSeason === 'Todas' || item.season === selectedSeason;
      const matchesQuery =
        !normalized ||
        item.name.toLowerCase().includes(normalized) ||
        item.origin.toLowerCase().includes(normalized) ||
        item.pairings.some((p) => p.toLowerCase().includes(normalized));
      return matchesSeason && matchesQuery;
    });
  }, [selectedSeason, query]);

  const activeIngredient =
    filteredIngredients.find((item) => item.id === activeId) ??
    filteredIngredients[0] ??
    null;

  return (
    <section id="ingredientes" className="py-20 border-t border-stone-200 bg-[#FAFAF9]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#14532D] tracking-wide mb-2">
              Despensa Brasileira · Sazonalidade &amp; Origem
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#141413] leading-tight">
              Índice de Ingredientes Sazonais
            </h2>
          </div>

          {/* Search & season filter bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar ingrediente ou região"
                aria-label="Buscar ingrediente ou região"
                className="w-full sm:w-56 pl-9 pr-3 py-2 text-sm bg-white border border-stone-200 rounded-md text-[#141413] placeholder:text-stone-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
              />
            </div>

            <div
              role="group"
              aria-label="Filtrar por estação"
              className="flex items-center gap-1 p-1 bg-stone-200/70 rounded-md overflow-x-auto"
            >
              {SEASONS.map((season) => {
                const active = selectedSeason === season;
                return (
                  <button
                    key={season}
                    type="button"
                    onClick={() => setSelectedSeason(season)}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                      active
                        ? 'bg-white text-[#141413] shadow-xs'
                        : 'text-stone-600 hover:text-[#141413]'
                    }`}
                  >
                    {season}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {filteredIngredients.length === 0 ? (
          <div className="p-12 text-center bg-white border border-stone-200 rounded-md">
            <p className="font-serif text-xl text-[#141413]">
              Nenhum ingrediente encontrado para esta seleção.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedSeason('Todas');
                setQuery('');
              }}
              className="mt-4 px-4 py-2 text-sm font-medium text-[#14532D] border border-[#14532D]/30 hover:bg-[#14532D]/5 rounded-md transition-colors cursor-pointer"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Catalog Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredIngredients.map((item) => {
                const isSelected = activeIngredient?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`text-left p-5 bg-white border rounded-md transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                      isSelected
                        ? 'border-[#14532D] shadow-sm'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <IngredientSvg variant={item.svgVariant} />
                      <span className="font-mono text-xs text-stone-400 tabular-nums">
                        {item.code}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-stone-500 mb-1">
                      <span className={isSelected ? 'text-[#14532D] font-medium' : ''}>
                        {item.season}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{item.origin}</span>
                    </div>

                    <h3 className="font-serif text-xl font-semibold text-[#141413] leading-snug">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-stone-500 italic truncate">
                      {item.scientificName}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Detail Inspector */}
            {activeIngredient && (
              <div className="lg:col-span-5 bg-white border border-stone-200 rounded-md p-6 md:p-7 lg:sticky lg:top-24">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-stone-200">
                  <div className="flex items-center gap-2 text-xs text-stone-500">
                    <span className="font-mono tabular-nums">{activeIngredient.code}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#14532D] font-medium">{activeIngredient.season}</span>
                    <span aria-hidden="true">·</span>
                    <span>Colheita: {activeIngredient.harvestWindow}</span>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-4">
                  <div className="p-3 bg-[#FAFAF9] border border-stone-200 rounded-md shrink-0">
                    <IngredientSvg variant={activeIngredient.svgVariant} />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#141413] leading-tight">
                      {activeIngredient.name}
                    </h3>
                    <p className="text-xs text-stone-500 mt-1">{activeIngredient.origin}</p>
                  </div>
                </div>

                <p className="mt-5 text-sm text-stone-700 leading-relaxed">
                  {activeIngredient.description}
                </p>

                <div className="mt-5 pt-5 border-t border-stone-200">
                  <h4 className="text-xs font-medium text-stone-500 mb-2">Aplicação Culinária</h4>
                  <p className="text-sm text-stone-700 leading-relaxed">
                    {activeIngredient.culinaryUse}
                  </p>
                </div>

                {/* Sensory Profile */}
                <div className="mt-5 pt-5 border-t border-stone-200">
                  <h4 className="text-xs font-medium text-stone-500 mb-3">Perfil Sensorial</h4>
                  <div className="space-y-2.5">
                    {activeIngredient.sensory.map((metric) => (
                      <div key={metric.label} className="grid grid-cols-12 items-center gap-3 text-xs">
                        <span className="col-span-4 text-stone-700">{metric.label}</span>
                        <div className="col-span-6 h-1.5 bg-stone-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#14532D] transition-[width] duration-200"
                            style={{ width: `${metric.score * 10}%` }}
                          />
                        </div>
                        <span className="col-span-2 text-right font-mono text-stone-500 tabular-nums">
                          {metric.score}/10
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pairings as clean unboxed inline text */}
                <div className="mt-5 pt-5 border-t border-stone-200">
                  <h4 className="text-xs font-medium text-stone-500 mb-2">Afinidades à Mesa</h4>
                  <p className="text-sm text-stone-800">
                    {activeIngredient.pairings.join(' · ')}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
