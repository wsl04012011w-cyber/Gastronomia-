import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  EDITORIAL_METRICS,
  ESSAYS,
  HERO_FEATURE,
  type EssayCategory,
  type GastronomyEssay,
} from './data/gastronomyData';
import { TopBar } from './components/TopBar';
import { ResilientImage } from './components/ResilientImage';
import { EssayModal } from './components/EssayModal';
import { TechniqueAtlas } from './components/TechniqueAtlas';
import { IngredientAtlas } from './components/IngredientAtlas';
import { SubscriptionModal } from './components/SubscriptionModal';

const ESSAY_CATEGORIES: EssayCategory[] = [
  'Todos',
  'Fogo & Brasa',
  'Fermentação',
  'Mar & Costa',
  'Confeitaria',
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<EssayCategory>('Todos');
  const [activeEssay, setActiveEssay] = useState<GastronomyEssay | null>(null);
  const [isSubscribeOpen, setIsSubscribeOpen] = useState(false);

  const filteredEssays = useMemo(() => {
    if (selectedCategory === 'Todos') return ESSAYS;
    return ESSAYS.filter((essay) => essay.category === selectedCategory);
  }, [selectedCategory]);

  const leadEssay = filteredEssays[0] ?? null;
  const secondaryEssays = filteredEssays.slice(1);

  return (
    <div id="topo" className="min-h-screen flex flex-col bg-[#FAFAF9] text-[#141413]">
      <TopBar onOpenSubscribe={() => setIsSubscribeOpen(true)} />

      <main className="flex-1">
        {/* Hero Editorial Split */}
        <section className="pt-10 pb-14 md:pt-14 md:pb-16">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between py-2">
                <div>
                  <p className="text-xs font-medium text-[#14532D] tracking-wide mb-4">
                    {HERO_FEATURE.issue}
                  </p>
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#141413] leading-[1.08] tracking-tight">
                    {HERO_FEATURE.title}
                  </h1>
                  <p className="mt-5 text-base md:text-lg text-stone-600 leading-relaxed max-w-lg">
                    {HERO_FEATURE.deck}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-stone-200 flex flex-wrap items-center gap-6">
                  <a
                    href="#ensaios"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#14532D] hover:bg-[#114224] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14532D]"
                  >
                    <span>Explorar Ensaios</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#tecnicas"
                    className="text-sm font-medium text-[#141413] hover:text-[#14532D] underline underline-offset-4 decoration-stone-300 hover:decoration-[#14532D] transition-colors whitespace-nowrap shrink-0 py-2"
                  >
                    Calculadora de Proporções
                  </a>
                </div>
              </div>

              <figure className="lg:col-span-7 flex flex-col">
                <div className="flex-1 min-h-[280px] sm:min-h-[380px] lg:min-h-[440px] overflow-hidden rounded-md border border-stone-200 bg-stone-100">
                  <ResilientImage
                    src={HERO_FEATURE.imageUrl}
                    alt={HERO_FEATURE.imageAlt}
                    fallbackTitle={HERO_FEATURE.title}
                    className="w-full h-full lg:h-full object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs font-serif italic text-stone-500">
                  {HERO_FEATURE.figureCaption}
                </figcaption>
              </figure>
            </div>

            {/* Full-width 4-column editorial strip directly below hero split */}
            <div className="mt-12 pt-8 border-t border-stone-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {EDITORIAL_METRICS.map((metric) => (
                <div key={metric.label}>
                  <p className="font-mono text-2xl md:text-3xl font-medium text-[#141413] tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-stone-800">{metric.label}</p>
                  <p className="mt-0.5 text-xs text-stone-500">{metric.subtext}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ensaios & Reportagens (3-tier salience + category filter) */}
        <section id="ensaios" className="py-20 border-t border-stone-200 bg-white">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-xl">
                <p className="text-xs font-medium text-[#14532D] tracking-wide mb-2">
                  Caderno Editorial · Reportagens de Cozinha
                </p>
                <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#141413] leading-tight">
                  Ensaios de Técnica e Território
                </h2>
              </div>

              <div
                role="group"
                aria-label="Filtrar ensaios por tema"
                className="flex items-center gap-1 p-1 bg-stone-100 rounded-md overflow-x-auto"
              >
                {ESSAY_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                        isActive
                          ? 'bg-white text-[#141413] shadow-xs'
                          : 'text-stone-600 hover:text-[#141413]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {leadEssay && (
              <div className="space-y-12">
                {/* Tier 1: Lead Story */}
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-12 border-b border-stone-200">
                  <div className="lg:col-span-7 overflow-hidden rounded-md border border-stone-200 bg-stone-100 aspect-[4/3]">
                    <ResilientImage
                      src={leadEssay.imageUrl}
                      alt={leadEssay.imageAlt}
                      fallbackTitle={leadEssay.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </div>
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex items-center gap-2 text-xs text-stone-500">
                      <span className="font-medium text-[#14532D]">{leadEssay.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{leadEssay.publishedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span>{leadEssay.readTime}</span>
                    </div>

                    <h3 className="font-serif text-3xl md:text-4xl font-semibold text-[#141413] leading-tight">
                      {leadEssay.title}
                    </h3>

                    <p className="text-base text-stone-600 leading-relaxed">
                      {leadEssay.subtitle}
                    </p>

                    <div className="pt-2 flex items-center justify-between gap-4">
                      <span className="text-xs text-stone-500">
                        Por <strong className="font-medium text-stone-800">{leadEssay.author}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveEssay(leadEssay)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#14532D] border border-[#14532D]/30 hover:bg-[#14532D] hover:text-white rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
                      >
                        <span>Ler ensaio</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>

                {/* Tier 2: Secondary Features */}
                {secondaryEssays.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {secondaryEssays.map((essay) => (
                      <article
                        key={essay.id}
                        className="flex flex-col justify-between bg-[#FAFAF9] border border-stone-200 rounded-md overflow-hidden transition-transform duration-150 hover:-translate-y-0.5"
                      >
                        <div>
                          <div className="aspect-[4/3] w-full overflow-hidden border-b border-stone-200 bg-stone-100">
                            <ResilientImage
                              src={essay.imageUrl}
                              alt={essay.imageAlt}
                              fallbackTitle={essay.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-6">
                            <div className="flex items-center gap-2 text-xs text-stone-500 mb-2.5">
                              <span className="font-medium text-[#14532D]">{essay.category}</span>
                              <span aria-hidden="true">·</span>
                              <span>{essay.readTime}</span>
                            </div>
                            <h3 className="font-serif text-2xl font-semibold text-[#141413] leading-snug">
                              {essay.title}
                            </h3>
                            <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
                              {essay.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="px-6 pb-6 pt-3 border-t border-stone-200/80 flex items-center justify-between gap-3">
                          <span className="text-xs text-stone-500 truncate">{essay.author}</span>
                          <button
                            type="button"
                            onClick={() => setActiveEssay(essay)}
                            className="text-xs font-medium text-[#14532D] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
                          >
                            Ler ensaio →
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Interactive Culinary Ratio Calculator */}
        <TechniqueAtlas />

        {/* Seasonal Ingredient Index */}
        <IngredientAtlas />
      </main>

      {/* Editorial Colophon Footer */}
      <footer id="colofao" className="border-t border-stone-200 bg-white py-14">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-stone-200">
            <div className="md:col-span-5">
              <p className="font-serif text-2xl font-semibold text-[#141413]">
                Mesa &amp; Ofício
              </p>
              <p className="mt-3 text-sm text-stone-600 leading-relaxed max-w-sm">
                Publicação independente dedicada à gastronomia de base, fermentação natural,
                técnica térmica e ingredientes sazonais de microprodutores.
              </p>
            </div>

            <div className="md:col-span-4 space-y-2 text-sm text-stone-600">
              <p className="text-xs font-medium text-stone-500 mb-3">Seções do Caderno</p>
              <ul className="space-y-2">
                <li>
                  <a href="#ensaios" className="hover:text-[#141413] transition-colors">
                    Ensaios de Temporada
                  </a>
                </li>
                <li>
                  <a href="#tecnicas" className="hover:text-[#141413] transition-colors">
                    Calculadora de Proporções
                  </a>
                </li>
                <li>
                  <a href="#ingredientes" className="hover:text-[#141413] transition-colors">
                    Índice de Ingredientes
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-medium text-stone-500">Edição Trimestral</p>
              <p className="text-sm text-stone-600 leading-relaxed">
                Receba os cadernos técnicos e guias de colheita diretamente por e-mail.
              </p>
              <button
                type="button"
                onClick={() => setIsSubscribeOpen(true)}
                className="px-4 py-2 text-sm font-medium text-white bg-[#14532D] hover:bg-[#114224] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Assinar Edição
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-500">
            <p>© 2026 Mesa &amp; Ofício. Todos os direitos reservados.</p>
            <p>Edição 14 · Impresso em São Paulo e distribuído digitalmente.</p>
          </div>
        </div>
      </footer>

      <EssayModal essay={activeEssay} onClose={() => setActiveEssay(null)} />
      <SubscriptionModal isOpen={isSubscribeOpen} onClose={() => setIsSubscribeOpen(false)} />
    </div>
  );
}
