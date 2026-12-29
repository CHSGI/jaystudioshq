import { useEffect, useRef } from 'react';
import { mediaUrl } from '../lib/media';

// Full-size image viewer on a native <dialog>: focus trap, Esc and inert page come free.
// Controlled: render with index = null when closed.
export default function Lightbox({ images, index, onClose, onChange }) {
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const swipeX = useRef(null);
  const open = index !== null && index !== undefined;
  const count = images.length;
  const go = (step) => onChange((index + step + count) % count);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    if (open && !dialog.open) {
      openerRef.current = document.activeElement;
      dialog.showModal();
      // React's autoFocus runs before showModal, which then moves focus to the first button
      dialog.querySelector('.lightbox-close')?.focus();
      document.body.style.overflow = 'hidden';
    }
    if (!open && dialog.open) dialog.close();
    return undefined;
  }, [open]);

  // Restore scroll and return focus to the thumbnail that opened it
  const handleClose = () => {
    document.body.style.overflow = '';
    openerRef.current?.focus?.();
    onClose();
  };

  const onKeyDown = (e) => {
    if (count < 2) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  };

  const swiped = useRef(false);
  const onPointerDown = (e) => { swipeX.current = e.clientX; swiped.current = false; };
  const onPointerUp = (e) => {
    if (swipeX.current === null) return;
    const dx = e.clientX - swipeX.current;
    swipeX.current = null;
    if (Math.abs(dx) > 50) {
      swiped.current = true; // so the click that follows doesn't count as a backdrop click
      if (count > 1) go(dx < 0 ? 1 : -1);
    }
  };

  // Click on empty space (the dialog or the area around the image) closes; clicks on the image don't.
  const onClick = (e) => {
    if (swiped.current) { swiped.current = false; return; }
    if (e.target === e.currentTarget || e.target.classList.contains('lightbox-figure')) {
      dialogRef.current.close();
    }
  };

  const image = open ? images[index] : null;

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Image viewer"
      onClose={handleClose}
      onKeyDown={onKeyDown}
      onClick={onClick}
    >
      {image && (
        <>
          <figure className="lightbox-figure" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
            <img src={mediaUrl(image.src)} alt={image.alt} width={image.w} height={image.h} draggable="false" />
          </figure>
          <div className="lightbox-bar">
            <span className="lightbox-count" aria-live="polite">{index + 1} / {count}</span>
            {count > 1 && (
              <>
                <button type="button" className="lightbox-btn" onClick={() => go(-1)} aria-label="Previous image">←</button>
                <button type="button" className="lightbox-btn" onClick={() => go(1)} aria-label="Next image">→</button>
              </>
            )}
            <button type="button" className="lightbox-btn lightbox-close" onClick={() => dialogRef.current.close()} aria-label="Close">
              ✕
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
