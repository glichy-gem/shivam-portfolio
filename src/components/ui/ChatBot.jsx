import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRobot, FaUser, FaTimes, FaPaperPlane } from 'react-icons/fa';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [currentStep, setCurrentStep] = useState('greeting');
  const [userInfo, setUserInfo] = useState({});
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Start with greeting message
      setTimeout(() => {
        addMessage('bot', "Hi! I'm your AI assistant. I can help you connect with Shivam for projects, collaborations, or just to say hello! 👋");
        setTimeout(() => {
          addMessage('bot', "What brings you here today?", 'quick_replies');
        }, 1000);
      }, 500);
    }
  }, [isOpen, messages.length]);

  const addMessage = (sender, text, type = 'text', options = {}) => {
    const newMessage = {
      id: Date.now(),
      sender,
      text,
      type,
      timestamp: new Date(),
      ...options
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const simulateTyping = (callback, delay = 1500) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      callback();
    }, delay);
  };

  const handleQuickReply = (reply) => {
    addMessage('user', reply);
    setInputValue('');
    
    simulateTyping(() => {
      handleBotResponse(reply);
    });
  };

  const handleBotResponse = (userInput) => {
    const input = userInput.toLowerCase();

    if (currentStep === 'greeting') {
      if (input.includes('project') || input.includes('work') || input.includes('hire') || input.includes('collaborate')) {
        setCurrentStep('project_inquiry');
        addMessage('bot', "Great! I'd love to help you with your project. Let me gather some details.", 'text');
        setTimeout(() => {
          addMessage('bot', "What type of project are you working on?", 'quick_replies', {
            quickReplies: ['AI/ML Development', 'Web Application', 'Mobile App', 'Consulting', 'Other']
          });
        }, 1000);
      } else if (input.includes('job') || input.includes('opportunity') || input.includes('career')) {
        setCurrentStep('job_inquiry');
        addMessage('bot', "Excellent! Shivam is always interested in new opportunities. Let me collect your details.", 'text');
        setTimeout(() => {
          addMessage('bot', "What type of role are you looking to fill?", 'quick_replies', {
            quickReplies: ['Full-time', 'Contract', 'Freelance', 'Internship', 'Consulting']
          });
        }, 1000);
      } else if (input.includes('hello') || input.includes('hi') || input.includes('connect')) {
        setCurrentStep('general_inquiry');
        addMessage('bot', "Nice to meet you! I'm here to help you connect with Shivam.", 'text');
        setTimeout(() => {
          addMessage('bot', "How would you like to get in touch?", 'quick_replies', {
            quickReplies: ['Email', 'LinkedIn', 'Schedule a Call', 'Just Say Hello']
          });
        }, 1000);
      } else {
        addMessage('bot', "I can help you with project inquiries, job opportunities, or general questions. What would you like to discuss?", 'quick_replies', {
          quickReplies: ['Project Work', 'Job Opportunity', 'General Question']
        });
      }
    } else if (currentStep === 'project_inquiry') {
      setUserInfo(prev => ({ ...prev, projectType: userInput }));
      setCurrentStep('project_details');
      addMessage('bot', `Perfect! ${userInput} sounds interesting. What's your timeline for this project?`, 'quick_replies', {
        quickReplies: ['ASAP', '1-2 weeks', '1 month', '2-3 months', 'Flexible']
      });
    } else if (currentStep === 'project_details') {
      setUserInfo(prev => ({ ...prev, timeline: userInput }));
      setCurrentStep('contact_info');
      addMessage('bot', "Got it! Now I need your contact information to connect you with Shivam.", 'text');
      setTimeout(() => {
        addMessage('bot', "What's your name?", 'input_prompt');
      }, 1000);
    } else if (currentStep === 'job_inquiry') {
      setUserInfo(prev => ({ ...prev, jobType: userInput }));
      setCurrentStep('job_details');
      addMessage('bot', `Thanks! A ${userInput.toLowerCase()} position. What company are you representing?`, 'input_prompt');
    } else if (currentStep === 'general_inquiry') {
      if (userInput.includes('email')) {
        addMessage('bot', "You can reach Shivam directly at shivam.yadav@example.com", 'text');
        setTimeout(() => {
          addMessage('bot', "Would you like me to help you with anything else?", 'quick_replies', {
            quickReplies: ['Yes', 'No, thanks']
          });
        }, 1000);
      } else if (userInput.includes('linkedin')) {
        addMessage('bot', "Connect with Shivam on LinkedIn: https://linkedin.com/in/shivamyadavv", 'text');
      } else if (userInput.includes('call')) {
        addMessage('bot', "I can help you schedule a call! What's your preferred time?", 'quick_replies', {
          quickReplies: ['Morning (9-12 PM)', 'Afternoon (12-5 PM)', 'Evening (5-8 PM)', 'Weekend']
        });
      }
    } else if (currentStep === 'contact_info') {
      if (!userInfo.name) {
        setUserInfo(prev => ({ ...prev, name: userInput }));
        addMessage('bot', `Nice to meet you, ${userInput}! What's your email address?`, 'input_prompt');
      } else if (!userInfo.email) {
        setUserInfo(prev => ({ ...prev, email: userInput }));
        addMessage('bot', "Perfect! And what's your phone number? (optional)", 'input_prompt');
      } else if (!userInfo.phone) {
        setUserInfo(prev => ({ ...prev, phone: userInput || 'Not provided' }));
        addMessage('bot', "Excellent! I have all the information I need.", 'text');
        setTimeout(() => {
          addMessage('bot', "Let me summarize your inquiry:", 'text');
          setTimeout(() => {
            addMessage('bot', `📋 Project: ${userInfo.projectType}\n⏰ Timeline: ${userInfo.timeline}\n👤 Name: ${userInfo.name}\n📧 Email: ${userInfo.email}\n📞 Phone: ${userInfo.phone}`, 'summary');
            setTimeout(() => {
              addMessage('bot', "I'll forward this to Shivam and he'll get back to you within 24 hours! 🚀", 'text');
              setTimeout(() => {
                addMessage('bot', "Is there anything else I can help you with?", 'quick_replies', {
                  quickReplies: ['No, thanks', 'View Portfolio', 'Schedule Call']
                });
              }, 1500);
            }, 2000);
          }, 1000);
        }, 1000);
      }
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    addMessage('user', inputValue);
    const userInput = inputValue;
    setInputValue('');
    
    simulateTyping(() => {
      handleBotResponse(userInput);
    });
  };

  const resetChat = () => {
    setMessages([]);
    setCurrentStep('greeting');
    setUserInfo({});
  };

  const QuickReplies = ({ replies }) => (
    <div className="flex flex-wrap gap-2 mt-3">
      {replies.map((reply, index) => (
        <motion.button
          key={index}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          onClick={() => handleQuickReply(reply)}
          className="px-3 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-lg text-sm hover:bg-primary-200 dark:hover:bg-primary-900/50 transition-colors duration-300"
        >
          {reply}
        </motion.button>
      ))}
    </div>
  );

  const MessageBubble = ({ message }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} mb-4`}
    >
      <div className={`flex items-start space-x-2 max-w-xs lg:max-w-md ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
          message.sender === 'user' 
            ? 'bg-primary-600 text-white' 
            : 'bg-secondary-200 dark:bg-secondary-700 text-secondary-600 dark:text-secondary-300'
        }`}>
          {message.sender === 'user' ? <FaUser className="w-4 h-4" /> : <FaRobot className="w-4 h-4" />}
        </div>
        <div className={`px-4 py-2 rounded-2xl ${
          message.sender === 'user'
            ? 'bg-primary-600 text-white'
            : 'bg-white dark:bg-secondary-800 text-secondary-900 dark:text-white border border-secondary-200 dark:border-secondary-700'
        }`}>
          {message.type === 'summary' ? (
            <pre className="whitespace-pre-wrap text-sm">{message.text}</pre>
          ) : (
            <p className="text-sm">{message.text}</p>
          )}
          {message.quickReplies && <QuickReplies replies={message.quickReplies} />}
        </div>
      </div>
    </motion.div>
  );

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary-600 hover:bg-primary-700 text-white rounded-full shadow-lg z-50 flex items-center justify-center transition-colors duration-300"
      >
        {isOpen ? <FaTimes className="w-6 h-6" /> : <FaRobot className="w-6 h-6" />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="fixed bottom-24 right-6 w-80 h-96 bg-white dark:bg-secondary-800 rounded-2xl shadow-2xl border border-secondary-200 dark:border-secondary-700 z-50 flex flex-col overflow-hidden"
          >
            {/* Chat Header */}
            <div className="bg-primary-600 text-white p-4 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <FaRobot className="w-5 h-5" />
                <span className="font-semibold">Shivam's Assistant</span>
              </div>
              <button
                onClick={resetChat}
                className="text-white/80 hover:text-white transition-colors duration-300"
              >
                <FaTimes className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-2">
              <AnimatePresence>
                {messages.map((message) => (
                  <MessageBubble key={message.id} message={message} />
                ))}
              </AnimatePresence>
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start mb-4"
                >
                  <div className="flex items-start space-x-2">
                    <div className="w-8 h-8 rounded-full bg-secondary-200 dark:bg-secondary-700 flex items-center justify-center">
                      <FaRobot className="w-4 h-4 text-secondary-600 dark:text-secondary-300" />
                    </div>
                    <div className="bg-white dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 px-4 py-2 rounded-2xl">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-secondary-200 dark:border-secondary-700">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 px-3 py-2 border border-secondary-200 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white placeholder-secondary-500 dark:placeholder-secondary-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  className="px-3 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors duration-300"
                >
                  <FaPaperPlane className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
