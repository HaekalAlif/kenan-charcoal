import React from 'react';
import { X } from 'lucide-react';

export default function Modal({ isOpen, onClose, children, titleId = 'spec-dialog-title' }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/85 p-4 backdrop-blur-sm"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-frame bg-forest p-6 shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 rounded-[3px] p-1 text-white/60 transition-colors hover:text-white"
          aria-label="Close dialog"
        >
          <X size={22} />
        </button>
        {children}
      </div>
    </div>
  );
}
