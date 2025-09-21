import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LogOut, 
  Leaf, 
  TrendingUp, 
  Users, 
  Lightbulb, 
  Plus,
  Car,
  Zap,
  Utensils,
  Trophy,
  Star,
  Target
} from 'lucide-react';
import CarbonTracker from './CarbonTracker';
import ActivityLogger from './ActivityLogger';
import Leaderboard from './Leaderboard';
import Suggestions from './Suggestions';
import Profile from './Profile';
import ConfettiEffect from './ConfettiEffect';
import './Dashboard.css';

const Dashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showConfetti, setShowConfetti] = useState(false);
  const [userData, setUserData] = useState({
    ...user,
    totalCarbonSaved: 0,
    level: 1,
    badges: [],
    activities: [],
    weeklyGoal: 50, // kg CO2 saved per week
    currentWeekSaved: 0
  });

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    { id: 'suggestions', label: 'Tips', icon: Lightbulb },
    { id: 'profile', label: 'Profile', icon: Users }
  ];

  const handleActivityLog = (activity) => {
    const carbonSaved = calculateCarbonSaved(activity);
    const newUserData = {
      ...userData,
      activities: [...userData.activities, { ...activity, id: Date.now(), carbonSaved }],
      currentWeekSaved: userData.currentWeekSaved + carbonSaved,
      totalCarbonSaved: userData.totalCarbonSaved + carbonSaved
    };

    // Check for level up
    const newLevel = Math.floor(newUserData.totalCarbonSaved / 100) + 1;
    if (newLevel > userData.level) {
      newUserData.level = newLevel;
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }

    // Check for badges
    const newBadges = checkForBadges(newUserData);
    if (newBadges.length > userData.badges.length) {
      newUserData.badges = newBadges;
    }

    setUserData(newUserData);
  };

  const calculateCarbonSaved = (activity) => {
    const carbonFactors = {
      transport: {
        'walking': 0,
        'cycling': 0,
        'bus': 0.05,
        'car': 0.2,
        'motorcycle': 0.1
      },
      food: {
        'vegetarian': 0.5,
        'vegan': 1.0,
        'local': 0.3,
        'organic': 0.2
      },
      energy: {
        'led_bulbs': 0.1,
        'unplugged': 0.05,
        'solar': 0.3
      }
    };

    let saved = 0;
    if (activity.type === 'transport' && activity.alternative) {
      const original = carbonFactors.transport[activity.method] || 0;
      const alternative = carbonFactors.transport[activity.alternative] || 0;
      saved = (original - alternative) * (activity.distance || 1);
    } else if (activity.type === 'food') {
      saved = carbonFactors.food[activity.choice] || 0;
    } else if (activity.type === 'energy') {
      saved = carbonFactors.energy[activity.action] || 0;
    }

    return Math.max(0, saved);
  };

  const checkForBadges = (data) => {
    const badges = [];
    
    if (data.totalCarbonSaved >= 10) badges.push({ id: 'first_save', name: 'First Steps', icon: '🌱' });
    if (data.totalCarbonSaved >= 50) badges.push({ id: 'eco_warrior', name: 'Eco Warrior', icon: '⚔️' });
    if (data.totalCarbonSaved >= 100) badges.push({ id: 'carbon_crusher', name: 'Carbon Crusher', icon: '💪' });
    if (data.activities.filter(a => a.type === 'transport').length >= 5) badges.push({ id: 'commuter', name: 'Green Commuter', icon: '🚲' });
    if (data.activities.filter(a => a.type === 'food').length >= 10) badges.push({ id: 'foodie', name: 'Eco Foodie', icon: '🥗' });
    if (data.level >= 5) badges.push({ id: 'legend', name: 'Green Legend', icon: '👑' });

    return badges;
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="dashboard-content">
            <CarbonTracker userData={userData} />
            <ActivityLogger onActivityLog={handleActivityLog} />
          </div>
        );
      case 'leaderboard':
        return <Leaderboard userData={userData} />;
      case 'suggestions':
        return <Suggestions userData={userData} />;
      case 'profile':
        return <Profile userData={userData} />;
      default:
        return null;
    }
  };

  return (
    <div className="dashboard">
      {showConfetti && <ConfettiEffect />}
      
      {/* Header */}
      <motion.header
        className="dashboard-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="header-content">
          <div className="header-left">
            <div className="logo">
              <Leaf className="logo-icon" />
              <span className="logo-text">GreenX</span>
            </div>
            <div className="user-info">
              <span className="user-name">Welcome, {userData.name}!</span>
              <div className="user-level">
                <Star className="level-icon" />
                Level {userData.level}
              </div>
            </div>
          </div>
          
          <div className="header-right">
            <div className="carbon-stats">
              <div className="stat">
                <Target className="stat-icon" />
                <span>{userData.currentWeekSaved.toFixed(1)}kg</span>
                <small>This Week</small>
              </div>
              <div className="stat">
                <Leaf className="stat-icon" />
                <span>{userData.totalCarbonSaved.toFixed(1)}kg</span>
                <small>Total Saved</small>
              </div>
            </div>
            <button className="btn btn-outline logout-btn" onClick={onLogout}>
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </motion.header>

      {/* Navigation */}
      <motion.nav
        className="dashboard-nav"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="nav-tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <motion.button
                key={tab.id}
                className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={20} />
                <span>{tab.label}</span>
              </motion.button>
            );
          })}
        </div>
      </motion.nav>

      {/* Main Content */}
      <motion.main
        className="dashboard-main"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </motion.main>
    </div>
  );
};

export default Dashboard;

