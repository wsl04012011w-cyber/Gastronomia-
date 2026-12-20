import { useEffect, useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SubscriptionModal({ isOpen, onClose }: SubscriptionModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [format, setFormat] = useState<'digital' | 'impresso'>('digital');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!name.trim() || !trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
      setError('Informe seu nome e um endereço de e-mail válido.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="subscribe-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-md bg-white border border-stone-200 rounded-lg shadow-xl p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-200">
          <div>
            <p className="text-xs font-medium text-[#14532D] mb-1">Caderno Trimestral</p>
            <h2
              id="subscribe-modal-title"
              className="font-serif text-2xl font-semibold text-[#141413]"
            >
              Assinar Edição Mesa &amp; Ofício
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Fechar assinatura"
            className="w-10 h-10 flex items-center justify-center rounded-md text-stone-500 hover:text-[#141413] hover:bg-stone-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-6 space-y-4">
            <div className="w-10 h-10 rounded-full bg-[#14532D]/10 text-[#14532D] flex items-center justify-center">
              <Check className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#141413]">
              Inscrição registrada para a Edição 15
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              Obrigado, {name.trim()}. Enviamos os detalhes da modalidade{' '}
              <span className="font-medium text-[#141413]">
                {format === 'digital' ? 'Edição Digital' : 'Caderno Impresso Trimestral'}
              </span>{' '}
              para <span className="font-mono text-xs">{email.trim()}</span>.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#14532D] hover:bg-[#114224] rounded-md transition-colors cursor-pointer"
            >
              Voltar ao caderno
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div>
              <label htmlFor="sub-name" className="block text-xs font-medium text-stone-700 mb-1.5">
                Nome completo
              </label>
              <input
                id="sub-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex.: Mariana Ferraz"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF9] border border-stone-200 rounded-md text-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
              />
            </div>

            <div>
              <label htmlFor="sub-email" className="block text-xs font-medium text-stone-700 mb-1.5">
                E-mail
              </label>
              <input
                id="sub-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nome@exemplo.com"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF9] border border-stone-200 rounded-md text-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-stone-700 mb-1.5">
                Formato da assinatura
              </span>
              <div className="grid grid-cols-2 gap-2 p-1 bg-stone-100 rounded-md">
                <button
                  type="button"
                  onClick={() => setFormat('digital')}
                  className={`py-2 px-3 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    format === 'digital'
                      ? 'bg-white text-[#141413] shadow-xs'
                      : 'text-stone-600 hover:text-[#141413]'
                  }`}
                >
                  Edição Digital
                </button>
                <button
                  type="button"
                  onClick={() => setFormat('impresso')}
                  className={`py-2 px-3 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    format === 'impresso'
                      ? 'bg-white text-[#141413] shadow-xs'
                      : 'text-stone-600 hover:text-[#141413]'
                  }`}
                >
                  Caderno Impresso
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#14532D] hover:bg-[#114224] rounded-md transition-colors cursor-pointer"
            >
              Confirmar assinatura
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
