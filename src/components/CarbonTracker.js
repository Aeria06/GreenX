import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line } from 'recharts';
import { TrendingUp, Calendar, Target, Award } from 'lucide-react';
import './CarbonTracker.css';

const CarbonTracker = ({ userData }) => {
  const [timeframe, setTimeframe] = useState('week');
  const [chartData, setChartData] = useState([]);

  const COLORS = ['#22c55e', '#f97316', '#3b82f6', '#8b5cf6', '#ef4444'];

  useEffect(() => {
    generateChartData();
  }, [userData, timeframe]);

  const generateChartData = () => {
    const activities = userData.activities || [];
    let filteredActivities = activities;

    if (timeframe === 'week') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      filteredActivities = activities.filter(a => new Date(a.timestamp || Date.now()) >= weekAgo);
    } else if (timeframe === 'month') {
      const monthAgo = new Date();
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      filteredActivities = activities.filter(a => new Date(a.timestamp || Date.now()) >= monthAgo);
    }

    const categoryData = filteredActivities.reduce((acc, activity) => {
      const category = activity.type;
      if (!acc[category]) {
        acc[category] = { name: category, value: 0, count: 0 };
      }
      acc[category].value += activity.carbonSaved || 0;
      acc[category].count += 1;
      return acc;
    }, {});

    const chartData = Object.values(categoryData).map((item, index) => ({
      ...item,
      name: item.name.charAt(0).toUpperCase() + item.name.slice(1),
      color: COLORS[index % COLORS.length]
    }));

    setChartData(chartData);
  };

  const weeklyData = [
    { day: 'Mon', saved: 2.1 },
    { day: 'Tue', saved: 3.2 },
    { day: 'Wed', saved: 1.8 },
    { day: 'Thu', saved: 4.5 },
    { day: 'Fri', saved: 2.9 },
    { day: 'Sat', saved: 3.7 },
    { day: 'Sun', saved: 2.3 }
  ];

  const progressPercentage = Math.min((userData.currentWeekSaved / userData.weeklyGoal) * 100, 100);

  return (
    <div className="carbon-tracker">
      <motion.div
        className="tracker-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="header-left">
          <h2 className="tracker-title">
            <TrendingUp className="title-icon" />
            Carbon Tracker
          </h2>
          <p className="tracker-subtitle">Track your environmental impact</p>
        </div>
        <div className="timeframe-selector">
          {['week', 'month', 'all'].map((period) => (
            <button
              key={period}
              className={`timeframe-btn ${timeframe === period ? 'active' : ''}`}
              onClick={() => setTimeframe(period)}
            >
              {period.charAt(0).toUpperCase() + period.slice(1)}
            </button>
          ))}
        </div>
      </motion.div>

      <div className="tracker-grid">
        {/* Progress Card */}
        <motion.div
          className="card progress-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="progress-header">
            <Target className="progress-icon" />
            <h3>Weekly Goal</h3>
          </div>
          <div className="progress-content">
            <div className="progress-circle">
              <div className="progress-text">
                <span className="progress-number">{userData.currentWeekSaved.toFixed(1)}</span>
                <span className="progress-label">kg CO₂ saved</span>
              </div>
              <svg className="progress-ring" width="120" height="120">
                <circle
                  className="progress-ring-background"
                  cx="60"
                  cy="60"
                  r="50"
                  fill="transparent"
                  stroke="rgba(34, 197, 94, 0.2)"
                  strokeWidth="8"
                />
                <motion.circle
                  className="progress-ring-fill"
                  cx="60"
                  cy="60"
                  r="50"
                  fill="transparent"
                  stroke="#22c55e"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 50}`}
                  strokeDashoffset={`${2 * Math.PI * 50 * (1 - progressPercentage / 100)}`}
                  initial={{ strokeDashoffset: 2 * Math.PI * 50 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 50 * (1 - progressPercentage / 100) }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </svg>
            </div>
            <div className="progress-details">
              <div className="progress-stat">
                <span className="stat-value">{progressPercentage.toFixed(0)}%</span>
                <span className="stat-label">of weekly goal</span>
              </div>
              <div className="progress-stat">
                <span className="stat-value">{userData.weeklyGoal - userData.currentWeekSaved}</span>
                <span className="stat-label">kg to go</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Pie Chart */}
        <motion.div
          className="card chart-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3>Carbon Savings by Category</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => [`${value.toFixed(1)} kg`, 'CO₂ Saved']}
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    border: '1px solid rgba(34, 197, 94, 0.3)',
                    borderRadius: '8px',
                    color: '#f8fafc'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="chart-legend">
            {chartData.map((item, index) => (
              <div key={index} className="legend-item">
                <div 
                  className="legend-color" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="legend-label">{item.name}</span>
                <span className="legend-value">{item.value.toFixed(1)}kg</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Weekly Trend */}
        <motion.div
          className="card chart-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3>Weekly Trend</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(34, 197, 94, 0.2)" />
                <XAxis 
                  dataKey="day" 
                  stroke="#94a3b8"
                  fontSize={12}
                />
                <YAxis 
                  stroke="#94a3b8"
                  fontSize={12}
                  label={{ value: 'kg CO₂', angle: -90, position: 'insideLeft' }}
                />
                <Tooltip 
                  formatter={(value) => [`${value} kg`, 'CO₂ Saved']}
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    border: '1px solid rgba(34, 197, 94, 0.3)',
                    borderRadius: '8px',
                    color: '#f8fafc'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="saved" 
                  stroke="#22c55e" 
                  strokeWidth={3}
                  dot={{ fill: '#22c55e', strokeWidth: 2, r: 6 }}
                  activeDot={{ r: 8, stroke: '#22c55e', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          className="card achievements-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="achievements-header">
            <Award className="achievements-icon" />
            <h3>Recent Achievements</h3>
          </div>
          <div className="achievements-list">
            {userData.badges.slice(-3).map((badge, index) => (
              <motion.div
                key={badge.id}
                className="achievement-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <span className="achievement-icon">{badge.icon}</span>
                <div className="achievement-details">
                  <span className="achievement-name">{badge.name}</span>
                  <span className="achievement-desc">Keep up the great work!</span>
                </div>
              </motion.div>
            ))}
            {userData.badges.length === 0 && (
              <div className="no-achievements">
                <span>Start logging activities to earn badges!</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CarbonTracker;

