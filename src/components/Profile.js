import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Calendar, 
  Award, 
  Target, 
  TrendingUp, 
  Settings,
  Edit3,
  Save,
  X
} from 'lucide-react';
import './Profile.css';

const Profile = ({ userData }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: userData.name,
    phone: userData.phone
  });

  const handleEdit = () => {
    setIsEditing(true);
    setEditData({
      name: userData.name,
      phone: userData.phone
    });
  };

  const handleSave = () => {
    // In a real app, this would update the user data
    setIsEditing(false);
    console.log('Profile updated:', editData);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData({
      name: userData.name,
      phone: userData.phone
    });
  };

  const handleInputChange = (field, value) => {
    setEditData({
      ...editData,
      [field]: value
    });
  };

  const joinDate = new Date(userData.joinDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const stats = [
    {
      label: 'Total CO₂ Saved',
      value: `${userData.totalCarbonSaved.toFixed(1)} kg`,
      icon: TrendingUp,
      color: '#22c55e'
    },
    {
      label: 'Current Level',
      value: `Level ${userData.level}`,
      icon: Target,
      color: '#f97316'
    },
    {
      label: 'Badges Earned',
      value: `${userData.badges.length} badges`,
      icon: Award,
      color: '#fbbf24'
    },
    {
      label: 'Activities Logged',
      value: `${userData.activities.length} activities`,
      icon: Calendar,
      color: '#3b82f6'
    }
  ];

  return (
    <div className="profile">
      <motion.div
        className="profile-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="header-left">
          <h2 className="profile-title">
            <User className="title-icon" />
            Profile
          </h2>
          <p className="profile-subtitle">Manage your account and view your progress</p>
        </div>
        <div className="header-actions">
          {!isEditing ? (
            <motion.button
              className="btn btn-outline edit-btn"
              onClick={handleEdit}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Edit3 size={18} />
              Edit Profile
            </motion.button>
          ) : (
            <div className="edit-actions">
              <motion.button
                className="btn btn-outline cancel-btn"
                onClick={handleCancel}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <X size={18} />
                Cancel
              </motion.button>
              <motion.button
                className="btn btn-primary save-btn"
                onClick={handleSave}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Save size={18} />
                Save Changes
              </motion.button>
            </div>
          )}
        </div>
      </motion.div>

      <div className="profile-content">
        {/* Profile Card */}
        <motion.div
          className="card profile-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="profile-info">
            <div className="avatar-section">
              <div className="avatar">
                <span className="avatar-emoji">🌱</span>
              </div>
              <div className="avatar-info">
                <h3 className="user-name">{userData.name}</h3>
                <p className="user-level">Level {userData.level} Eco Warrior</p>
                <p className="join-date">Joined {joinDate}</p>
              </div>
            </div>

            <div className="profile-details">
              {isEditing ? (
                <div className="edit-form">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      value={editData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="input"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      value={editData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="input"
                    />
                  </div>
                </div>
              ) : (
                <div className="profile-fields">
                  <div className="profile-field">
                    <label>Full Name</label>
                    <span>{userData.name}</span>
                  </div>
                  <div className="profile-field">
                    <label>Phone Number</label>
                    <span>{userData.phone}</span>
                  </div>
                  <div className="profile-field">
                    <label>Member Since</label>
                    <span>{joinDate}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="stats-grid">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                className="card stat-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="stat-icon" style={{ '--stat-color': stat.color }}>
                  <Icon size={24} />
                </div>
                <div className="stat-content">
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Recent Activities */}
        <motion.div
          className="card activities-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <div className="activities-header">
            <Calendar className="activities-icon" />
            <h3>Recent Activities</h3>
          </div>
          <div className="activities-list">
            {userData.activities.length > 0 ? (
              userData.activities.slice(-5).reverse().map((activity, index) => (
                <motion.div
                  key={activity.id}
                  className="activity-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <div className="activity-icon">
                    {activity.type === 'transport' && '🚗'}
                    {activity.type === 'food' && '🍽️'}
                    {activity.type === 'energy' && '⚡'}
                  </div>
                  <div className="activity-details">
                    <span className="activity-type">
                      {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}
                    </span>
                    <span className="activity-description">
                      {activity.type === 'transport' && `${activity.method} → ${activity.alternative}`}
                      {activity.type === 'food' && `${activity.choice} ${activity.meal}`}
                      {activity.type === 'energy' && `${activity.action}`}
                    </span>
                  </div>
                  <div className="activity-impact">
                    <span className="impact-value">+{activity.carbonSaved.toFixed(1)}kg</span>
                    <span className="impact-label">CO₂ saved</span>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="no-activities">
                <span>No activities logged yet. Start tracking your eco-friendly actions!</span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Badges Showcase */}
        <motion.div
          className="card badges-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <div className="badges-header">
            <Award className="badges-icon" />
            <h3>Your Badges</h3>
          </div>
          <div className="badges-showcase">
            {userData.badges.length > 0 ? (
              userData.badges.map((badge, index) => (
                <motion.div
                  key={badge.id}
                  className="badge-showcase-item"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <span className="badge-emoji">{badge.icon}</span>
                  <span className="badge-name">{badge.name}</span>
                </motion.div>
              ))
            ) : (
              <div className="no-badges">
                <span>Complete activities to earn your first badge!</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;

