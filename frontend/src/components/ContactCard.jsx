import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiEdit2, FiTrash2, FiMail, FiPhone, FiMapPin, FiBriefcase, FiCalendar } from 'react-icons/fi';

const ContactCard = ({ contact, onDelete, viewMode = 'grid' }) => {
  const navigate = useNavigate();

  if (viewMode === 'list') {
    return (
      <div className="glass-card rounded-2xl p-4 hover:shadow-xl transition-all duration-300 group">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 flex-1">
            <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white font-bold text-lg">
              {contact.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">{contact.name}</h3>
              <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400 mt-1">
                <span className="flex items-center gap-1"><FiMail size={14} /> {contact.email}</span>
                <span className="flex items-center gap-1"><FiPhone size={14} /> {contact.phone}</span>
              </div>
            </div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => navigate(`/edit/${contact._id}`)}
              className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl transition-colors"
            >
              <FiEdit2 size={18} />
            </button>
            <button
              onClick={() => onDelete(contact._id)}
              className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"
            >
              <FiTrash2 size={18} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 group animate-slide-up">
      <div className="relative p-6">
        <div className="absolute top-0 right-0 w-32 h-32 gradient-bg opacity-10 rounded-full blur-2xl"></div>
        
        <div className="flex justify-between items-start mb-4 relative">
          <div className="flex-1">
            <div className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center text-white font-bold text-2xl mb-3 shadow-lg">
              {contact.name.charAt(0).toUpperCase()}
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
              {contact.name}
            </h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300 group-hover:transform group-hover:translate-x-1 transition-all">
                <FiMail className="flex-shrink-0 text-blue-500" />
                <span className="text-sm truncate">{contact.email}</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300 group-hover:transform group-hover:translate-x-1 transition-all">
                <FiPhone className="flex-shrink-0 text-green-500" />
                <span className="text-sm">{contact.phone}</span>
              </div>
              {contact.address && (
                <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300 group-hover:transform group-hover:translate-x-1 transition-all">
                  <FiMapPin className="flex-shrink-0 text-purple-500" />
                  <span className="text-sm truncate">{contact.address}</span>
                </div>
              )}
              {contact.company && (
                <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300 group-hover:transform group-hover:translate-x-1 transition-all">
                  <FiBriefcase className="flex-shrink-0 text-orange-500" />
                  <span className="text-sm">{contact.company}</span>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {contact.notes && (
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400 italic">
              "{contact.notes.length > 100 ? contact.notes.substring(0, 100) + '...' : contact.notes}"
            </p>
          </div>
        )}
        
        <div className="mt-4 flex items-center justify-between text-xs text-gray-500 dark:text-gray-500">
          <span className="flex items-center gap-1">
            <FiCalendar size={12} />
            {new Date(contact.createdAt).toLocaleDateString()}
          </span>
          <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => navigate(`/edit/${contact._id}`)}
              className="px-3 py-1 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors text-sm font-medium"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(contact._id)}
              className="px-3 py-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors text-sm font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactCard;