'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play, X } from 'lucide-react';

const AUTOPLAY_DELAY = 5500;

type DemoCarouselProps = {
  open: boolean;
  onClose: () => void;
};

function isImageList(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(image => typeof image === 'string' && image.startsWith('/'));
}

export default function DemoCarousel({ open, onClose }: DemoCarouselProps) {
  const [images, setImages] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [retryCount, setRetryCount] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const pointerStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!open) return;

    const controller = new AbortController();
    setIsLoading(true);
    setError(false);

    const loadImages = async () => {
      try {
        const response = await fetch('/gallery-manifest.json', { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Gallery manifest returned HTTP ${response.status}`);
        }

        const data: unknown = await response.json();
        if (!isImageList(data)) {
          throw new Error('Gallery manifest has an invalid format');
        }

        setImages(data);
        setActiveIndex(0);
      } catch (loadError) {
        if (controller.signal.aborted) return;
        console.error('Unable to load the demonstration gallery.', loadError);
        setError(true);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    void loadImages();
    return () => controller.abort();
  }, [open, retryCount]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    setIsPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, [open]);

  useEffect(() => {
    if (!open || !isPlaying || images.length < 2) return;

    const timer = window.setInterval(() => {
      setActiveIndex(current => (current + 1) % images.length);
    }, AUTOPLAY_DELAY);

    return () => window.clearInterval(timer);
  }, [images.length, isPlaying, open]);

  if (!open) return null;

  const showPrevious = () => {
    setActiveIndex(current => (current - 1 + images.length) % images.length);
  };

  const showNext = () => {
    setActiveIndex(current => (current + 1) % images.length);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') onClose();
    if (event.key === 'Tab') {
      const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('button:not(:disabled)'));
      const firstButton = buttons[0];
      const lastButton = buttons[buttons.length - 1];

      if (event.shiftKey && document.activeElement === firstButton) {
        event.preventDefault();
        lastButton?.focus();
      } else if (!event.shiftKey && document.activeElement === lastButton) {
        event.preventDefault();
        firstButton?.focus();
      }
    }
    if (event.key === 'ArrowLeft' && images.length > 1) {
      event.preventDefault();
      showPrevious();
    }
    if (event.key === 'ArrowRight' && images.length > 1) {
      event.preventDefault();
      showNext();
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = event.clientX;
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;

    const distance = event.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(distance) < 45 || images.length < 2) return;
    if (distance > 0) showPrevious();
    else showNext();
  };

  return (
    <div
      className="demo-overlay"
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="demo-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Galeria de demonstração da Edilma & Design"
        onKeyDown={handleKeyDown}
      >
        <header className="demo-header">
          <div className="demo-brandline">
            <span className="eyebrow"><i /> Edilma &amp; Design</span>
            <span className="demo-header-divider">/</span>
            <span className="demo-header-caption">Galeria de demonstração</span>
          </div>
          <button
            ref={closeButtonRef}
            className="demo-close"
            type="button"
            onClick={onClose}
            aria-label="Fechar demonstração"
          >
            <X size={19} />
          </button>
        </header>

        {isLoading ? (
          <div className="demo-message" role="status">Preparando a galeria...</div>
        ) : error ? (
          <div className="demo-message" role="alert">
            <p>Não foi possível carregar as imagens agora.</p>
            <button type="button" className="demo-retry" onClick={() => setRetryCount(count => count + 1)}>
              Tentar novamente
            </button>
          </div>
        ) : images.length === 0 ? (
          <div className="demo-message" role="status">
            <p>A galeria ainda não tem imagens.</p>
            <span>Adicione fotos à pasta <code>public/images</code> e reinicie o servidor ou gere um novo build.</span>
          </div>
        ) : (
          <>
            <div
              className="demo-stage"
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerCancel={() => { pointerStartX.current = null; }}
            >
              <img
                key={images[activeIndex]}
                className="demo-image"
                src={images[activeIndex]}
                alt={`Imagem ${activeIndex + 1} da galeria de demonstração da Edilma & Design`}
                draggable={false}
              />
              {images.length > 1 && (
                <>
                  <button
                    className="demo-arrow demo-arrow-previous"
                    type="button"
                    onClick={showPrevious}
                    aria-label="Imagem anterior"
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <button
                    className="demo-arrow demo-arrow-next"
                    type="button"
                    onClick={showNext}
                    aria-label="Próxima imagem"
                  >
                    <ArrowRight size={20} />
                  </button>
                </>
              )}
              <div className="demo-image-meta" aria-live="polite">
                <span>FEITO COM AFETO</span>
                <span>{String(activeIndex + 1).padStart(2, '0')} <i>/</i> {String(images.length).padStart(2, '0')}</span>
              </div>
              {isPlaying && images.length > 1 && (
                <div className="demo-progress" aria-hidden="true">
                  <span key={activeIndex} />
                </div>
              )}
            </div>

            <footer className="demo-footer">
              <div className="demo-footer-copy">
                <span className="eyebrow"><i /> Feito para inspirar</span>
                <h2 id="demo-gallery-title">Um presente só seu</h2>
                <p>Ideias que ganham forma com a sua história.</p>
              </div>
              <div className="demo-controls">
                {images.length > 1 && (
                  <>
                    <div className="demo-dots" role="group" aria-label="Selecionar imagem">
                      {images.map((image, index) => (
                        <button
                          key={image}
                          className={index === activeIndex ? 'demo-dot demo-dot-active' : 'demo-dot'}
                          type="button"
                          onClick={() => setActiveIndex(index)}
                          aria-label={`Ir para imagem ${index + 1}`}
                          aria-current={index === activeIndex ? 'true' : undefined}
                        />
                      ))}
                    </div>
                    <button
                      className="demo-play-toggle"
                      type="button"
                      onClick={() => setIsPlaying(playing => !playing)}
                      aria-label={isPlaying ? 'Pausar reprodução automática' : 'Retomar reprodução automática'}
                    >
                      {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                    </button>
                  </>
                )}
              </div>
            </footer>
          </>
        )}
      </section>
    </div>
  );
}
