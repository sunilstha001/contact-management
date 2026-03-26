import React from 'react';
import { FiAlertTriangle, FiX } from 'react-icons/fi';

const ConfirmDialog = ({ isOpen, onClose, onConfirm, contactName }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="glass-card rounded-2xl shadow-2xl max-w-md w-full p-6 transform animate-slide-up">
        <div className="flex justify-end">
          <button onClick={onClose} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
            <FiX size={20} />
          </button>
        </div>
        
        <div className="flex items-center justify-center mb-4">
          <div className="bg-red-100 dark:bg-red-900/30 p-4 rounded-full">
            <FiAlertTriangle className="text-red-600 dark:text-red-500 text-3xl" />
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center mb-2">
          Delete Contact
        </h3>
        
        <p className="text-gray-600 dark:text-gray-400 text-center mb-6">
          Are you sure you want to delete <span className="font-semibold text-gray-900 dark:text-white">{contactName}</span>? This action cannot be undone.
        </p>
        
        <div className="flex justify-center space-x-3">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="btn-danger px-5 py-2"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;