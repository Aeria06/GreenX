import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Zap, Users } from 'lucide-react';
import './LoginPage.css';

const LoginPage = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setIsLoading(true);
    
    // Simulate login process
    setTimeout(() => {
      onLogin({
        id: Date.now(),
        name: formData.name,
        phone: formData.phone,
        joinDate: new Date().toISOString(),
        totalCarbonSaved: 0,
        level: 1,
        badges: []
      });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Background Elements */}
        <div className="bg-elements">
          <motion.div
            className="bg-leaf bg-leaf-1"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Leaf size={40} />
          </motion.div>
          <motion.div
            className="bg-leaf bg-leaf-2"
            animate={{ rotate: [0, -15, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <Leaf size={30} />
          </motion.div>
          <motion.div
            className="bg-leaf bg-leaf-3"
            animate={{ rotate: [0, 20, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
          >
            <Leaf size={25} />
          </motion.div>
        </div>

        {/* Main Content */}
        <motion.div
          className="login-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Logo */}
          <motion.div
            className="logo-container"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <div className="logo">
              <motion.div
                className="logo-icon"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Leaf size={48} />
              </motion.div>
              <h1 className="logo-text">GreenX</h1>
            </div>
            <p className="logo-subtitle">Gamified Campus Carbon Tracker</p>
          </motion.div>

          {/* Features */}
          <motion.div
            className="features"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="feature">
              <Zap className="feature-icon" />
              <span>Track Your Carbon Footprint</span>
            </div>
            <div className="feature">
              <Users className="feature-icon" />
              <span>Compete with Friends</span>
            </div>
            <div className="feature">
              <Leaf className="feature-icon" />
              <span>Earn Green Badges</span>
            </div>
          </motion.div>

          {/* Login Form */}
          <motion.form
            className="login-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                className="input"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Enter your phone number"
                className="input"
                required
              />
            </div>

            <motion.button
              type="submit"
              className="btn btn-primary login-btn"
              disabled={isLoading || !formData.name || !formData.phone}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isLoading ? (
                <>
                  <motion.div
                    className="spinner"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  Logging In...
                </>
              ) : (
                <>
                  <Zap size={20} />
                  Start Tracking
                </>
              )}
            </motion.button>
          </motion.form>

          {/* Footer */}
          <motion.div
            className="login-footer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <p>Join thousands of students making a difference!</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;

