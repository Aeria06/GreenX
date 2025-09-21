import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Car, 
  Utensils, 
  Zap, 
  Check, 
  X,
  MapPin,
  Clock,
  Leaf
} from 'lucide-react';
import './ActivityLogger.css';

const ActivityLogger = ({ onActivityLog }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [formData, setFormData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    {
      id: 'transport',
      name: 'Transport',
      icon: Car,
      color: '#3b82f6',
      fields: [
        { name: 'method', label: 'Transport Method', type: 'select', options: ['car', 'bus', 'motorcycle', 'cycling', 'walking'] },
        { name: 'alternative', label: 'Alternative Used', type: 'select', options: ['walking', 'cycling', 'bus', 'car', 'motorcycle'] },
        { name: 'distance', label: 'Distance (km)', type: 'number', placeholder: 'Enter distance' }
      ]
    },
    {
      id: 'food',
      name: 'Food',
      icon: Utensils,
      color: '#f97316',
      fields: [
        { name: 'choice', label: 'Food Choice', type: 'select', options: ['vegetarian', 'vegan', 'local', 'organic'] },
        { name: 'meal', label: 'Meal Type', type: 'select', options: ['breakfast', 'lunch', 'dinner', 'snack'] }
      ]
    },
    {
      id: 'energy',
      name: 'Energy',
      icon: Zap,
      color: '#8b5cf6',
      fields: [
        { name: 'action', label: 'Energy Action', type: 'select', options: ['led_bulbs', 'unplugged', 'solar'] },
        { name: 'duration', label: 'Duration (hours)', type: 'number', placeholder: 'Enter duration' }
      ]
    }
  ];

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setFormData({});
  };

  const handleInputChange = (fieldName, value) => {
    setFormData({
      ...formData,
      [fieldName]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCategory || Object.keys(formData).length === 0) return;

    setIsSubmitting(true);

    const activity = {
      type: selectedCategory.id,
      ...formData,
      timestamp: new Date().toISOString()
    };

    // Simulate API call
    setTimeout(() => {
      onActivityLog(activity);
      setIsSubmitting(false);
      handleClose();
    }, 1000);
  };

  const handleClose = () => {
    setIsOpen(false);
    setSelectedCategory(null);
    setFormData({});
  };

  const isFormValid = () => {
    if (!selectedCategory) return false;
    return selectedCategory.fields.every(field => formData[field.name]);
  };

  return (
    <div className="activity-logger">
      <motion.button
        className="logger-trigger"
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Plus className="trigger-icon" />
        <span>Log Activity</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="logger-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          >
            <motion.div
              className="logger-modal"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h2>Log Your Eco Activity</h2>
                <button className="close-btn" onClick={handleClose}>
                  <X size={20} />
                </button>
              </div>

              <div className="modal-content">
                {!selectedCategory ? (
                  <div className="category-selection">
                    <h3>Choose Activity Category</h3>
                    <div className="categories-grid">
                      {categories.map((category) => {
                        const Icon = category.icon;
                        return (
                          <motion.button
                            key={category.id}
                            className="category-card"
                            onClick={() => handleCategorySelect(category)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            style={{ '--category-color': category.color }}
                          >
                            <Icon className="category-icon" />
                            <span className="category-name">{category.name}</span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <form className="activity-form" onSubmit={handleSubmit}>
                    <div className="form-header">
                      <div className="selected-category">
                        <selectedCategory.icon className="category-icon" />
                        <span>{selectedCategory.name}</span>
                      </div>
                      <button
                        type="button"
                        className="back-btn"
                        onClick={() => setSelectedCategory(null)}
                      >
                        ← Back
                      </button>
                    </div>

                    <div className="form-fields">
                      {selectedCategory.fields.map((field) => (
                        <div key={field.name} className="form-field">
                          <label htmlFor={field.name}>{field.label}</label>
                          {field.type === 'select' ? (
                            <select
                              id={field.name}
                              value={formData[field.name] || ''}
                              onChange={(e) => handleInputChange(field.name, e.target.value)}
                              className="input"
                              required
                            >
                              <option value="">Select {field.label}</option>
                              {field.options.map((option) => (
                                <option key={option} value={option}>
                                  {option.charAt(0).toUpperCase() + option.slice(1).replace('_', ' ')}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <input
                              id={field.name}
                              type={field.type}
                              value={formData[field.name] || ''}
                              onChange={(e) => handleInputChange(field.name, e.target.value)}
                              placeholder={field.placeholder}
                              className="input"
                              required
                            />
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="form-actions">
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={handleClose}
                        disabled={isSubmitting}
                      >
                        Cancel
                      </button>
                      <motion.button
                        type="submit"
                        className="btn btn-primary"
                        disabled={!isFormValid() || isSubmitting}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {isSubmitting ? (
                          <>
                            <motion.div
                              className="spinner"
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            />
                            Logging...
                          </>
                        ) : (
                          <>
                            <Leaf size={18} />
                            Log Activity
                          </>
                        )}
                      </motion.button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ActivityLogger;

