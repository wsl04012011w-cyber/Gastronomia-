interface TopBarProps {
  onOpenSubscribe: () => void;
}

export function TopBar({ onOpenSubscribe }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#FAFAF9]/95 backdrop-blur-sm border-b border-stone-200">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element text wordmark */}
        <a
          href="#topo"
          className="font-serif text-2xl font-semibold tracking-tight text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-sm"
        >
          Mesa &amp; Ofício
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600"
        >
          <a
            href="#ensaios"
            className="hover:text-[#141413] hover:underline underline-offset-4 decoration-[#14532D] transition-colors whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-sm"
          >
            Ensaios
          </a>
          <a
            href="#tecnicas"
            className="hover:text-[#141413] hover:underline underline-offset-4 decoration-[#14532D] transition-colors whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-sm"
          >
            Técnicas
          </a>
          <a
            href="#ingredientes"
            className="hover:text-[#141413] hover:underline underline-offset-4 decoration-[#14532D] transition-colors whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-sm"
          >
            Ingredientes
          </a>
          <a
            href="#colofao"
            className="hover:text-[#141413] hover:underline underline-offset-4 decoration-[#14532D] transition-colors whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-sm"
          >
            Colofão
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenSubscribe}
            className="px-4 py-2.5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#114224] transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14532D]"
          >
            Assinar Edição
          </button>
        </div>
      </div>
    </header>
  );
}
