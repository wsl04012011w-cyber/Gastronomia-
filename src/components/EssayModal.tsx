import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import type { GastronomyEssay } from '../data/gastronomyData';
import { ResilientImage } from './ResilientImage';

interface EssayModalProps {
  essay: GastronomyEssay | null;
  onClose: () => void;
}

export function EssayModal({ essay, onClose }: EssayModalProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!essay) return;
    setProgress(0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [essay, onClose]);

  if (!essay) return null;

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setProgress(100);
      return;
    }
    setProgress(Math.min(100, Math.round((el.scrollTop / maxScroll) * 100)));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="essay-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#FAFAF9] text-[#141413] border border-stone-200 rounded-lg shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Reading progress hairline */}
        <div className="h-1 w-full bg-stone-200 shrink-0">
          <div
            className="h-full bg-[#14532D] transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Modal top bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-stone-200 bg-white shrink-0">
          <div className="flex items-center gap-2 text-xs text-stone-500 truncate">
            <span className="font-medium text-[#14532D]">{essay.category}</span>
            <span aria-hidden="true">·</span>
            <span>{essay.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{essay.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar ensaio"
            className="w-10 h-10 flex items-center justify-center rounded-md text-stone-600 hover:text-[#141413] hover:bg-stone-100 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable editorial body */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="overflow-y-auto px-6 py-8 md:px-12 md:py-10"
        >
          <header className="max-w-3xl mb-8">
            <h2
              id="essay-modal-title"
              className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-[#141413] leading-[1.12] tracking-tight"
            >
              {essay.title}
            </h2>
            <p className="mt-4 text-base md:text-lg text-stone-600 leading-relaxed">
              {essay.subtitle}
            </p>
            <div className="mt-5 pt-4 border-t border-stone-200 flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <span className="font-medium text-stone-800">{essay.author}</span>
              <span aria-hidden="true">·</span>
              <span>{essay.authorRole}</span>
            </div>
          </header>

          <figure className="mb-10">
            <div className="aspect-[4/3] max-h-[420px] w-full overflow-hidden rounded-md bg-stone-100 border border-stone-200">
              <ResilientImage
                src={essay.imageUrl}
                alt={essay.imageAlt}
                fallbackTitle={essay.title}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs font-serif italic text-stone-500">
              {essay.figureNumber} — {essay.figureCaption}
            </figcaption>
          </figure>

          {/* Two-column asymmetric reading grid: 70% prose / 30% margin notes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-6 text-base text-stone-800 leading-[1.8] max-w-prose">
              {essay.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#141413]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}

              <blockquote className="my-8 py-6 border-y border-stone-300 text-center">
                <p className="font-serif italic text-2xl text-[#141413] leading-snug">
                  “{essay.pullQuote}”
                </p>
              </blockquote>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="p-5 bg-white border border-stone-200 rounded-md">
                <h3 className="text-xs font-medium text-stone-500 tracking-wide pb-3 border-b border-stone-200">
                  Notas de Bancada
                </h3>
                <dl className="divide-y divide-stone-200">
                  {essay.marginNotes.map((note) => (
                    <div key={note.label} className="py-3.5 first:pt-3 last:pb-0">
                      <dt className="text-xs text-stone-500">{note.label}</dt>
                      <dd className="mt-1 font-mono text-sm font-medium text-[#14532D] tabular-nums">
                        {note.value}
                      </dd>
                      <dd className="mt-1 text-xs text-stone-600 leading-relaxed">
                        {note.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
