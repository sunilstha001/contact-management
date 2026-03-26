import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiUserPlus, FiEdit } from 'react-icons/fi';
import ContactForm from '../components/ContactForm';
import LoadingSpinner from '../components/LoadingSpinner';
import { getContact, createContact, updateContact } from '../services/api';
import { useAuth } from '../context/AuthContext';

const AddEditContact = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [initialData, setInitialData] = useState(null);
  const isEditing = !!id;
  const { isAuthenticated } = useAuth();

  // Check authentication
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (isEditing) {
      fetchContact();
    }
  }, [id]);

  const fetchContact = async () => {
    try {
      setLoading(true);
      const data = await getContact(id);
      setInitialData(data.data);
    } catch (error) {
      toast.error(error.message || 'Failed to fetch contact');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      setLoading(true);
      if (isEditing) {
        await updateContact(id, formData);
        toast.success('Contact updated successfully');
      } else {
        await createContact(formData);
        toast.success('Contact created successfully');
      }
      navigate('/');
    } catch (error) {
      console.error('Submit error:', error); // Debug
      toast.error(error.message || `Failed to ${isEditing ? 'update' : 'create'} contact`);
      setLoading(false);
    }
  };

  if (loading && isEditing) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="glass-effect rounded-2xl shadow-xl p-6 md:p-8 animate-slide-up">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
            {isEditing ? (
              <FiEdit className="text-blue-600 dark:text-blue-400 text-2xl" />
            ) : (
              <FiUserPlus className="text-blue-600 dark:text-blue-400 text-2xl" />
            )}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {isEditing ? 'Edit Contact' : 'Add New Contact'}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
              {isEditing ? 'Update contact information' : 'Fill in the details to add a new contact'}
            </p>
          </div>
        </div>
        
        <ContactForm
          initialData={initialData}
          onSubmit={handleSubmit}
          isEditing={isEditing}
        />
      </div>
    </div>
  );
};

export default AddEditContact;