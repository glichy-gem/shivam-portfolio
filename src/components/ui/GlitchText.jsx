import React, { useState, useEffect } from 'react';

const GlitchText = ({ children, className = "" }) => {
  const [glitchedText, setGlitchedText] = useState(children);
  const [isGlitching, setIsGlitching] = useState(false);

  const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?~`';

  const createGlitch = () => {
    setIsGlitching(true);
    
    let iterations = 0;
    const maxIterations = 30;

    const interval = setInterval(() => {
      setGlitchedText(prev => 
        prev.split('').map((char, index) => {
          if (index < iterations) {
            return children[index];
          }
          return glitchChars[Math.floor(Math.random() * glitchChars.length)];
        }).join('')
      );

      if (iterations >= children.length) {
        clearInterval(interval);
        setIsGlitching(false);
        setGlitchedText(children);
      }

      iterations += 1 / 3;
    }, 50);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.1) { // 10% chance to glitch
        createGlitch();
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [children]);

  return (
    <span
      className={`${className} ${isGlitching ? 'text-red-500' : ''} transition-colors duration-200`}
      onMouseEnter={createGlitch}
      style={{
        fontFamily: 'monospace',
        textShadow: isGlitching ? '2px 0 #ff0000, -2px 0 #00ffff' : 'none',
        animation: isGlitching ? 'glitch 0.3s infinite' : 'none'
      }}
    >
      {glitchedText}
    </span>
  );
};

export default GlitchText;
