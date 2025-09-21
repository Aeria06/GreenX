import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const ConfettiEffect = () => {
  const [confettiPieces, setConfettiPieces] = useState([]);

  useEffect(() => {
    // Generate confetti pieces
    const pieces = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: window.innerHeight + 10,
      delay: Math.random() * 0.5,
      duration: 2 + Math.random() * 2,
      color: ['#22c55e', '#f97316', '#fbbf24', '#3b82f6', '#8b5cf6'][Math.floor(Math.random() * 5)],
      size: 8 + Math.random() * 8,
      rotation: Math.random() * 360
    }));

    setConfettiPieces(pieces);

    // Clean up after animation
    const timer = setTimeout(() => {
      setConfettiPieces([]);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="confetti-container">
      {confettiPieces.map((piece) => (
        <motion.div
          key={piece.id}
          className="confetti-piece"
          style={{
            left: piece.x,
            backgroundColor: piece.color,
            width: piece.size,
            height: piece.size,
            borderRadius: '50%'
          }}
          initial={{
            y: piece.y,
            rotate: piece.rotation,
            opacity: 1
          }}
          animate={{
            y: -100,
            rotate: piece.rotation + 720,
            opacity: 0
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: "easeOut"
          }}
        />
      ))}
      
      {/* Celebration Message */}
      <motion.div
        className="celebration-message"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <div className="message-content">
          <span className="celebration-emoji">🎉</span>
          <h3>Level Up!</h3>
          <p>Congratulations on your progress!</p>
        </div>
      </motion.div>
    </div>
  );
};

export default ConfettiEffect;

