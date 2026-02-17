 import React from 'react';
import { Heart, Activity, MapPin, History, Moon, Sun, LogOut, Smile, Meh, Frown, CheckCircle, BookOpen, Bot, User } from 'lucide-react'; // <-- 1. Import User icon

// ... (DailyStressLog component remains exactly the same)
function DailyStressLog({ darkMode, stressLog, handleLogStress }) {
  // ... (Code is the same as before)
  const cardBg = darkMode ? 'bg-gray-800' : 'bg-white';
  const today = new Date().toLocaleDateString('en-GB');
  const logForToday = stressLog.find(log => log.date === today);

  return (
    <div className={'rounded-xl shadow-lg p-6 ' + cardBg}>
      <h3 className="text-xl font-bold mb-4 text-center">How are you feeling today?</h3>
      {logForToday ? (
        <div className="text-center p-4 rounded-lg bg-green-100 dark:bg-green-900 border border-green-300 dark:border-green-700">
          <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-2" />
          <p className="font-semibold text-green-700 dark:text-green-300">
            You logged your stress as "{logForToday.level}" today.
          </p>
          <p className="text-xs opacity-70 mt-1">You can update this by clicking another button.</p>
        </div>
      ) : (
        <p className="text-center text-sm opacity-70 mb-4">Log your daily stress to find patterns.</p>
      )}
      
      <div className="flex justify-around items-center mt-6 gap-2">
        <button onClick={() => handleLogStress('low')} className={`flex flex-col items-center p-3 rounded-lg transition-all ${logForToday?.level === 'low' ? 'bg-blue-500 text-white shadow-lg' : 'hover:bg-blue-100 dark:hover:bg-gray-700'}`}><Smile className="w-8 h-8 mb-1" /><span className="text-sm font-semibold">Low</span></button>
        <button onClick={() => handleLogStress('moderate')} className={`flex flex-col items-center p-3 rounded-lg transition-all ${logForToday?.level === 'moderate' ? 'bg-orange-500 text-white shadow-lg' : 'hover:bg-orange-100 dark:hover:bg-gray-700'}`}><Meh className="w-8 h-8 mb-1" /><span className="text-sm font-semibold">Moderate</span></button>
        <button onClick={() => handleLogStress('high')} className={`flex flex-col items-center p-3 rounded-lg transition-all ${logForToday?.level === 'high' ? 'bg-red-500 text-white shadow-lg' : 'hover:bg-red-100 dark:hover:bg-gray-700'}`}><Frown className="w-8 h-8 mb-1" /><span className="text-sm font-semibold">High</span></button>
      </div>
    </div>
  );
}

function HomePage({ 
  darkMode, setDarkMode, setCurrentPage, 
  prediction, handleLogout, user,
  stressLog, handleLogStress 
}) {
  const theme = darkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-blue-50 to-red-50 text-gray-800';
  const cardBg = darkMode ? 'bg-gray-800' : 'bg-white';

  return (
    <div className={'min-h-screen p-4 ' + theme}>
      
      {/* Header Section */}
      <header className="flex justify-end gap-4 mb-8">
        <button 
          onClick={() => setDarkMode(!darkMode)} 
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          title="Toggle Theme"
        >
          {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
        </button>

        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </header>

      <div className="max-w-4xl mx-auto">
        
        {/* Welcome Section */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart className="w-12 h-12 text-red-500 fill-current animate-pulse" />
          </div>
          <h1 className="text-4xl font-bold mb-2">Welcome, {user?.name || 'Guest'}</h1>
          <p className="text-xl opacity-75">Check your heart health status</p>
        </div>

        {/* Stress Log */}
        <div className="mb-10">
          <DailyStressLog darkMode={darkMode} stressLog={stressLog} handleLogStress={handleLogStress} />
        </div>

        {/* Quick Actions Grid - INCREASED COLUMNS for new button */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 mb-10">
          <button 
            onClick={() => setCurrentPage('assessment')} 
            className={'p-6 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 ' + cardBg}
          >
            <Activity className="w-10 h-10 text-blue-500 mb-4 mx-auto" />
            <h3 className="text-xl font-bold mb-2">New Assessment</h3>
            <p className="text-sm opacity-70">Start a new check</p>
          </button>

          <button 
            onClick={() => setCurrentPage('history')} 
            className={'p-6 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 ' + cardBg}
          >
            <History className="w-10 h-10 text-purple-500 mb-4 mx-auto" />
            <h3 className="text-xl font-bold mb-2">View History</h3>
            <p className="text-sm opacity-70">Track your progress</p>
          </button>

          <button 
            onClick={() => setCurrentPage('doctors')} 
            className={'p-6 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 ' + cardBg}
          >
            <MapPin className="w-10 h-10 text-green-500 mb-4 mx-auto" />
            <h3 className="text-xl font-bold mb-2">Find Doctors</h3>
            <p className="text-sm opacity-70">Locate specialists</p>
          </button>

          <button 
            onClick={() => setCurrentPage('learn')} 
            className={'p-6 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 ' + cardBg}
          >
            <BookOpen className="w-10 h-10 text-indigo-500 mb-4 mx-auto" />
            <h3 className="text-xl font-bold mb-2">Learn Health</h3>
            <p className="text-sm opacity-70">Educational resources</p>
          </button>

          <button 
            onClick={() => setCurrentPage('ai-chat')} 
            className={'p-6 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 ' + cardBg}
          >
            <Bot className="w-10 h-10 text-teal-500 mb-4 mx-auto" />
            <h3 className="text-xl font-bold mb-2">AI Assistant</h3>
            <p className="text-sm opacity-70">Chat with our bot</p>
          </button>

          {/* --- 2. New Profile Button --- */}
          <button 
            onClick={() => setCurrentPage('profile')} 
            className={'p-6 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 ' + cardBg}
          >
            <User className="w-10 h-10 text-gray-500 mb-4 mx-auto" />
            <h3 className="text-xl font-bold mb-2">My Profile</h3>
            <p className="text-sm opacity-70">Settings & Data</p>
          </button>
          {/* ----------------------------- */}
        </div>

        {/* Latest Prediction */}
        {prediction && (
          <div className={'rounded-xl shadow-lg p-8 ' + cardBg}>
            <h2 className="text-2xl font-bold mb-6 text-center">Most Recent Result</h2>
            <div className="text-center">
              <div className={`text-6xl font-bold mb-2 ${prediction.color === 'green' ? 'text-green-500' : prediction.color === 'orange' ? 'text-orange-500' : 'text-red-500'}`}>
                {prediction.score}%
              </div>
              <button 
                onClick={() => setCurrentPage('assessment')} 
                className="bg-blue-500 text-white py-3 px-6 rounded-lg hover:bg-blue-600 font-semibold"
              >
                View Full Details
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;