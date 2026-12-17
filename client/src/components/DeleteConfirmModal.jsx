import { useEffect, useRef } from 'react';
export default function DeleteConfirmModal({ product, deleting, onCancel, onConfirm }) {
  const cancelRef = useRef(null);
  useEffect(() => {
    cancelRef.current?.focus();
    function keyDown(event) {
      if (event.key === 'Escape' && !deleting) onCancel();
      if (event.key === 'Tab') {
        const buttons = Array.from(document.querySelectorAll('.modal button'));
        const index = buttons.indexOf(document.activeElement);
        if (event.shiftKey && index === 0) { event.preventDefault(); buttons.at(-1).focus(); }
        if (!event.shiftKey && index === buttons.length - 1) { event.preventDefault(); buttons[0].focus(); }
      }
    }
    document.addEventListener('keydown', keyDown);
    return () => document.removeEventListener('keydown', keyDown);
  }, [deleting, onCancel]);
  return <div className="modal-backdrop"><div className="modal" role="dialog" aria-modal="true" aria-labelledby="delete-title" aria-describedby="delete-description">
    <h3 id="delete-title">Delete product?</h3><p id="delete-description">Remove {product.name} from the catalogue? This cannot be undone.</p>
    <div className="modal-actions"><button ref={cancelRef} type="button" onClick={onCancel} disabled={deleting}>Keep product</button><button type="button" className="danger-button" onClick={onConfirm} disabled={deleting}>{deleting ? 'Deleting…' : 'Delete product'}</button></div>
  </div></div>;
}
