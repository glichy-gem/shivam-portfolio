import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TerminalLoader = ({ onComplete }) => {
  const [currentLine, setCurrentLine] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  const terminalLines = [
    { text: 'Initializing AI/ML Portfolio...', delay: 1000 },
    { text: 'Loading TensorFlow models...', delay: 800 },
    { text: 'Compiling React components...', delay: 600 },
    { text: 'Optimizing performance...', delay: 700 },
    { text: 'Deploying to cloud...', delay: 900 },
    { text: 'Portfolio ready! 🚀', delay: 500 }
  ];

  useEffect(() => {
    if (currentLine >= terminalLines.length) {
      setTimeout(() => {
        onComplete && onComplete();
      }, 1000);
      return;
    }

    const line = terminalLines[currentLine];
    let charIndex = 0;
    setCurrentText('');

    const typeInterval = setInterval(() => {
      if (charIndex < line.text.length) {
        setCurrentText(line.text.substring(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          setCurrentLine(prev => prev + 1);
        }, line.delay);
      }
    }, 50);

    return () => clearInterval(typeInterval);
  }, [currentLine]);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);

    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      <div className="w-full max-w-2xl mx-4">
        {/* Terminal Header */}
        <div className="bg-gray-800 rounded-t-lg p-3 flex items-center space-x-2">
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <div className="text-gray-300 text-sm ml-4">shivam@portfolio:~$</div>
        </div>

        {/* Terminal Body */}
        <div className="bg-black rounded-b-lg p-6 font-mono text-green-400 min-h-[200px]">
          {terminalLines.slice(0, currentLine).map((line, index) => (
            <div key={index} className="mb-2">
              <span className="text-blue-400">shivam@portfolio:~$</span>{' '}
              {line.text}
            </div>
          ))}
          
          {currentLine < terminalLines.length && (
            <div className="flex items-center">
              <span className="text-blue-400">shivam@portfolio:~$</span>{' '}
              <span>{currentText}</span>
              {showCursor && <span className="text-green-400">_</span>}
            </div>
          )}

          {currentLine >= terminalLines.length && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center mt-8"
            >
              <div className="text-4xl mb-4">🚀</div>
              <div className="text-lg">Welcome to my portfolio!</div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TerminalLoader;
