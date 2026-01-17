import React from "react";

const Modal = ({ isOpen, onClose, onConfirm, title, message }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-light-surface dark:bg-dark-surface p-6 rounded-xl shadow-2xl max-w-sm w-full border border-light-border dark:border-dark-border animate-in fade-in zoom-in duration-200">
        <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-2">
          {title}
        </h3>
        <p className="text-light-muted dark:text-dark-muted mb-6">{message}</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-light-muted hover:text-light-text transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
          >
            Confirm Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
