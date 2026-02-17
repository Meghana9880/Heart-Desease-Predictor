 import React, { useState } from 'react';
import { Heart, User, Mail, Lock, Moon, Sun } from 'lucide-react';

function LoginPage({ onLogin, darkMode, setDarkMode }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isLogin) {
      const storedUser = localStorage.getItem('user_' + formData.email);
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        if (userData.password === formData.password) {
          onLogin(userData);
        } else {
          alert('Incorrect password!'); // Use custom modal in production
        }
      } else {
        alert('No account found. Please sign up.'); // Use custom modal in production
      }
    } else {
      if (!formData.name || !formData.email || !formData.password) {
        alert('Please fill in all fields'); // Use custom modal in production
        return;
      }
      
      const existingUser = localStorage.getItem('user_' + formData.email);
      if (existingUser) {
        alert('Account already exists. Please login.'); // Use custom modal in production
        setIsLogin(true);
        return;
      }
      
      const userData = { name: formData.name, email: formData.email, password: formData.password };
      localStorage.setItem('user_' + formData.email, JSON.stringify(userData));
      onLogin(userData);
    }
  };

  const theme = darkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-blue-50 to-red-50 text-gray-800';
  const cardBg = darkMode ? 'bg-gray-800' : 'bg-white';
  const inputBg = darkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300';

  return (
    <div className={'min-h-screen flex items-center justify-center p-4 ' + theme}>
      {/* Theme Toggle Button */}
      <button 
        onClick={() => setDarkMode(!darkMode)} 
        className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      >
        {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
      </button>
      
      <div className={'rounded-2xl shadow-2xl p-8 w-full max-w-md ' + cardBg}>
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Heart className="w-16 h-16 text-red-500 animate-pulse" fill="currentColor" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Heart Health Monitor</h1>
          <p className="opacity-70">Your health, our priority</p>
        </div>

        {/* Toggle Tabs */}
        <div className="flex mb-8 border-b border-gray-200 dark:border-gray-700">
          <button 
            onClick={() => setIsLogin(true)} 
            className={'flex-1 pb-4 font-semibold transition-all ' + (isLogin ? 'border-b-2 border-red-500 text-red-500' : 'opacity-50')}
          >
            Login
          </button>
          <button 
            onClick={() => setIsLogin(false)} 
            className={'flex-1 pb-4 font-semibold transition-all ' + (!isLogin ? 'border-b-2 border-red-500 text-red-500' : 'opacity-50')}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Name Input (Sign Up Only) */}
          {!isLogin && (
            <div>
              <label className="block text-sm font-bold mb-2 ml-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input 
                  type="text" 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  className={'w-full pl-10 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 ' + inputBg} 
                  placeholder="John Doe" 
                />
              </div>
            </div>
          )}
          
          {/* Email Input */}
          <div>
            <label className="block text-sm font-bold mb-2 ml-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input 
                type="email" 
                value={formData.email} 
                onChange={(e) => setFormData({...formData, email: e.target.value})} 
                className={'w-full pl-10 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 ' + inputBg} 
                placeholder="john@example.com" 
              />
            </div>
          </div>
          
          {/* Password Input */}
          <div>
            <label className="block text-sm font-bold mb-2 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input 
                type="password" 
                value={formData.password} 
                onChange={(e) => setFormData({...formData, password: e.target.value})} 
                className={'w-full pl-10 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 ' + inputBg} 
                placeholder="••••••••" 
              />
            </div>
          </div>
          
          {/* Submit Button */}
          <button 
            type="submit" 
            className="w-full bg-red-500 text-white py-3 rounded-lg font-bold hover:bg-red-600 transition-colors shadow-lg hover:shadow-red-500/30"
          >
            {isLogin ? 'Login' : 'Create Account'}
          </button>

        </form>
      </div>
    </div>
  );
}

export default LoginPage;