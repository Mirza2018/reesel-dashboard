import { useEffect } from 'react';
import { Trash2, X, AlertTriangle, Loader2 } from 'lucide-react';

export default function DeleteModal({
  isOpen,
  onClose,
  onConfirm,
  title = 'Delete Item',
  message,
  itemName,
  itemDetails,
  isLoading = false,
  confirmText = 'Delete',
  cancelText = 'Cancel',
}) {
  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !isLoading) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isLoading, onClose]);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isLoading) {
          onClose();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
    >
      <div className="relative w-full max-w-md bg-[#16171d] border border-[#2e313d] rounded-2xl shadow-2xl p-6 text-white overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          disabled={isLoading}
          className="absolute top-4 right-4 p-1 rounded-lg text-[#8e92a4] hover:text-white hover:bg-[#22242b] transition disabled:opacity-40"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* Danger Icon */}
        <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center mb-4">
          <Trash2 size={22} />
        </div>

        {/* Modal Title */}
        <h3 id="delete-modal-title" className="text-lg font-bold text-white mb-2">
          {title}
        </h3>

        {/* Message */}
        <p className="text-sm text-[#8e92a4] mb-4 leading-relaxed">
          {message || (
            <>
              Are you sure you want to delete{' '}
              <span className="text-white font-medium">"{itemName}"</span>? This
              action cannot be undone and will permanently remove this item.
            </>
          )}
        </p>

        {/* Item Details Card (Optional) */}
        {itemDetails && (
          <div className="bg-[#121316] border border-[#22242b] rounded-xl p-3.5 mb-5">
            {itemDetails}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="px-4 py-2.5 rounded-xl border border-[#2e313d] bg-[#1a1c24] text-[#cfd3dc] hover:text-white hover:bg-[#22242b] font-medium text-sm transition disabled:opacity-40 cursor-pointer"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-medium text-sm transition flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shadow-lg shadow-red-600/20"
          >
            {isLoading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Deleting...</span>
              </>
            ) : (
              <>
                <Trash2 size={16} />
                <span>{confirmText}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

