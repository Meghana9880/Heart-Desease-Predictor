import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Moon, Sun } from 'lucide-react';

function AiAssistantPage({ darkMode, setDarkMode, setCurrentPage, user }) {
  const theme = darkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-blue-50 to-red-50 text-gray-800';
  const cardBg = darkMode ? 'bg-gray-800' : 'bg-white';
  const inputBg = darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300';

  const [messages, setMessages] = useState([
    { id: 1, text: `Hello ${user?.name || 'there'}! I'm your Heart Health Assistant. You can ask me about diet, exercise, stress, or cholesterol.`, sender: 'bot' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // --- THE BOT'S BRAIN (Simple Keyword Logic) ---
  const generateResponse = (input) => {
    const lowerInput = input.toLowerCase();

    if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
      return "Hi there! How is your heart feeling today?";
    }
    if (lowerInput.includes('diet') || lowerInput.includes('food') || lowerInput.includes('eat')) {
      return "For heart health, focus on: 1. Leafy green vegetables. 2. Whole grains. 3. Berries. 4. Fatty fish like salmon. Avoid processed foods and excessive salt!";
    }
    if (lowerInput.includes('exercise') || lowerInput.includes('workout') || lowerInput.includes('walk')) {
      return "The American Heart Association recommends at least 150 minutes of moderate exercise per week. Even a 30-minute brisk walk daily makes a huge difference!";
    }
    if (lowerInput.includes('stress') || lowerInput.includes('anxious')) {
      return "Chronic stress is hard on the heart. Try deep breathing: Inhale for 4 seconds, hold for 4, and exhale for 4. Have you logged your stress in the dashboard today?";
    }
    if (lowerInput.includes('cholesterol')) {
      return "There are two main types: LDL (Bad) and HDL (Good). To lower LDL, reduce saturated fats (red meat, butter) and increase fiber intake (oats, beans).";
    }
    if (lowerInput.includes('pain') || lowerInput.includes('chest')) {
      return "⚠️ IMPORTANT: If you are experiencing chest pain, shortness of breath, or discomfort in your arm/jaw, please seek immediate medical attention or call emergency services. I am just a bot!";
    }
    
    return "That's a great question. While I focus on heart topics like diet, exercise, and stress, remember to consult your doctor for specific medical advice.";
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    // 1. Add User Message
    const newMessages = [...messages, { id: Date.now(), text: inputText, sender: 'user' }];
    setMessages(newMessages);
    setInputText('');
    setIsTyping(true);

    // 2. Simulate Bot Typing Delay
    setTimeout(() => {
      const botResponse = generateResponse(newMessages[newMessages.length - 1].text);
      setMessages(prev => [...prev, { id: Date.now() + 1, text: botResponse, sender: 'bot' }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className={'min-h-screen p-4 ' + theme}>
      
      {/* Theme Toggle */}
      <button 
        onClick={() => setDarkMode(!darkMode)} 
        className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors z-10"
      >
        {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
      </button>

      <div className="max-w-2xl mx-auto h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-4">
          <button 
            onClick={() => setCurrentPage('home')} 
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            ← Back
          </button>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Bot className="w-8 h-8 text-blue-500" />
            Health Assistant
          </h2>
        </div>

        {/* Chat Window */}
        <div className={`flex-1 rounded-xl shadow-xl overflow-hidden flex flex-col ${cardBg}`}>
          
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg flex gap-3 ${
                  msg.sender === 'user' 
                    ? 'bg-blue-500 text-white rounded-br-none' 
                    : (darkMode ? 'bg-gray-700 text-white rounded-bl-none' : 'bg-gray-100 text-gray-800 rounded-bl-none')
                }`}>
                  {msg.sender === 'bot' && <Bot className="w-5 h-5 flex-shrink-0 mt-1" />}
                  <p>{msg.text}</p>
                  {msg.sender === 'user' && <User className="w-5 h-5 flex-shrink-0 mt-1" />}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className={`p-3 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} className={`p-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask about diet, exercise, or stress..." 
                className={`flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${inputBg}`}
              />
              <button 
                type="submit" 
                className="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50"
                disabled={!inputText.trim()}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
}

export default AiAssistantPage;