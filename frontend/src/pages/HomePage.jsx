import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiPlus, FiUsers, FiSearch, FiFilter, FiGrid, FiList } from 'react-icons/fi';
import ContactCard from '../components/ContactCard';
import ConfirmDialog from '../components/ConfirmDialog';
import LoadingSpinner from '../components/LoadingSpinner';
import { getContacts, deleteContact } from '../services/api';

const HomePage = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [deleteDialog, setDeleteDialog] = useState({ isOpen: false, contactId: null, contactName: '' });

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const data = await getContacts();
      setContacts(data.data);
    } catch (error) {
      toast.error(error.message || 'Failed to fetch contacts');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteContact(deleteDialog.contactId);
      setContacts(contacts.filter(contact => contact._id !== deleteDialog.contactId));
      toast.success('Contact deleted successfully');
      setDeleteDialog({ isOpen: false, contactId: null, contactName: '' });
    } catch (error) {
      toast.error(error.message || 'Failed to delete contact');
    }
  };

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (contact.phone && contact.phone.includes(searchTerm))
  );

  const stats = {
    total: contacts.length,
    recent: contacts.filter(c => new Date(c.createdAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="relative mb-12">
        <div className="absolute inset-0 gradient-bg opacity-10 blur-3xl rounded-full"></div>
        <div className="relative text-center mb-8 animate-slide-up">
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Your Contacts, Organized
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Manage all your important contacts in one place with our beautiful and intuitive interface
          </p>
        </div>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="glass-card rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300">
            <div className="text-4xl mb-2">👥</div>
            <div className="text-3xl font-bold gradient-text">{stats.total}</div>
            <div className="text-gray-600 dark:text-gray-400">Total Contacts</div>
          </div>
          <div className="glass-card rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300">
            <div className="text-4xl mb-2">🆕</div>
            <div className="text-3xl font-bold gradient-text">{stats.recent}</div>
            <div className="text-gray-600 dark:text-gray-400">New This Week</div>
          </div>
        </div>
        
        {/* Search and Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-8">
          <div className="relative w-full sm:w-96">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search contacts by name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm text-gray-900 dark:text-white input-focus"
            />
          </div>
          
          <div className="flex gap-3 w-full sm:w-auto">
            <div className="flex rounded-xl bg-gray-100 dark:bg-gray-800 p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'gradient-bg text-white' : 'text-gray-600 dark:text-gray-400'}`}
              >
                <FiGrid size={20} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'gradient-bg text-white' : 'text-gray-600 dark:text-gray-400'}`}
              >
                <FiList size={20} />
              </button>
            </div>
            
            <Link to="/add" className="btn-primary flex items-center gap-2 whitespace-nowrap">
              <FiPlus size={20} />
              Add Contact
            </Link>
          </div>
        </div>
        
        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Found <span className="font-semibold gradient-text">{filteredContacts.length}</span> contact{filteredContacts.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>
      
      {/* Contacts Display */}
      {loading ? (
        <LoadingSpinner />
      ) : filteredContacts.length === 0 ? (
        <div className="text-center py-16 animate-fade-in">
          <div className="text-7xl mb-4 animate-float">📭</div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            No contacts found
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {searchTerm ? 'Try a different search term' : 'Start building your contact list'}
          </p>
          {!searchTerm && (
            <Link to="/add" className="btn-primary inline-flex items-center gap-2">
              <FiPlus />
              Add Your First Contact
            </Link>
          )}
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredContacts.map((contact) => (
            <ContactCard
              key={contact._id}
              contact={contact}
              onDelete={(id) => {
                const contactToDelete = contacts.find(c => c._id === id);
                setDeleteDialog({
                  isOpen: true,
                  contactId: id,
                  contactName: contactToDelete.name
                });
              }}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredContacts.map((contact) => (
            <ContactCard
              key={contact._id}
              contact={contact}
              onDelete={(id) => {
                const contactToDelete = contacts.find(c => c._id === id);
                setDeleteDialog({
                  isOpen: true,
                  contactId: id,
                  contactName: contactToDelete.name
                });
              }}
              viewMode="list"
            />
          ))}
        </div>
      )}
      
      <ConfirmDialog
        isOpen={deleteDialog.isOpen}
        onClose={() => setDeleteDialog({ isOpen: false, contactId: null, contactName: '' })}
        onConfirm={handleDelete}
        contactName={deleteDialog.contactName}
      />
    </div>
  );
};

export default HomePage;