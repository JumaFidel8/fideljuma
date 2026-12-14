import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

interface ProjectMediaProps {
  imagePath: string;
  imageAlt: string;
  projectTitle: string;
  className?: string;
}

export function ProjectMedia({ imagePath, imageAlt, projectTitle, className = '' }: ProjectMediaProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      } else if (event.key === 'Tab') {
        event.preventDefault();
        closeRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [isOpen]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={`project-media group ${className}`}
        aria-label={`Enlarge image for ${projectTitle}`}
        onClick={() => setIsOpen(true)}
      >
        <img src={imagePath} alt={imageAlt} loading="lazy" decoding="async" className="project-media-image" />
        <span className="project-media-hint" aria-hidden="true">View image <span>↗</span></span>
      </button>

      {isOpen && (
        <div
          className="project-lightbox"
          role="presentation"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="project-lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={`${projectTitle} image`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              className="project-lightbox-close"
              aria-label="Close image preview"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
            <img src={imagePath} alt={imageAlt} />
            <p>{projectTitle}</p>
          </div>
        </div>
      )}
    </>
  );
}
