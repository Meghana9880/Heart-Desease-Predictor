 import React, { useState } from 'react';
import { User, Download, Trash2, Shield, Moon, Sun, FileText, Activity, HeartPulse, Save } from 'lucide-react';

function ProfilePage({ 
  darkMode, setDarkMode, setCurrentPage, user, 
  predictionHistory, handleExportData, handleClearData,
  emergencyData, setEmergencyData // <-- These props receive the data from App.js
}) {
  const theme = darkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-blue-50 to-red-50 text-gray-800';
  const cardBg = darkMode ? 'bg-gray-800' : 'bg-white';
  const inputBg = darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300';

  // Local state for the form inputs
  const [tempData, setTempData] = useState(emergencyData || { bloodType: '', contactName: '', contactNumber: '', conditions: '' });

  // Save button handler
  const handleSaveEmergency = () => {
    setEmergencyData(tempData); // Updates the App.js state
    alert("Emergency Medical ID updated successfully!");
  };

  // Stats Calculation
  const totalAssessments = predictionHistory.length;
  const avgScore = totalAssessments > 0 
    ? (predictionHistory.reduce((acc, curr) => acc + curr.score, 0) / totalAssessments).toFixed(0) 
    : 0;
  const highRiskCount = predictionHistory.filter(p => p.level === 'High Risk').length;

  return (
    <div className={'min-h-screen p-4 ' + theme}>
      <button 
        onClick={() => setDarkMode(!darkMode)} 
        className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      >
        {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
      </button>

      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => setCurrentPage('home')} 
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            ← Back
          </button>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <User className="w-8 h-8" /> My Profile
          </h2>
        </div>

        {/* User Info */}
        <div className={`rounded-xl shadow-lg p-6 mb-6 ${cardBg} flex items-center gap-6`}>
          <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center text-white text-3xl font-bold">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div>
            <h3 className="text-2xl font-bold">{user?.name || 'Guest User'}</h3>
            <p className="opacity-70">{user?.email || 'No email linked'}</p>
            <div className="flex items-center gap-2 mt-2 text-sm text-green-600 dark:text-green-400">
              <Shield className="w-4 h-4" /><span>Account Active</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className={`p-4 rounded-xl shadow ${cardBg} text-center`}>
            <FileText className="w-8 h-8 mx-auto mb-2 text-blue-500" />
            <div className="text-2xl font-bold">{totalAssessments}</div>
            <div className="text-xs opacity-70 uppercase tracking-wide">Total Checks</div>
          </div>
          <div className={`p-4 rounded-xl shadow ${cardBg} text-center`}>
            <Activity className="w-8 h-8 mx-auto mb-2 text-purple-500" />
            <div className="text-2xl font-bold">{avgScore}%</div>
            <div className="text-xs opacity-70 uppercase tracking-wide">Avg. Risk Score</div>
          </div>
          <div className={`p-4 rounded-xl shadow ${cardBg} text-center`}>
            <Shield className="w-8 h-8 mx-auto mb-2 text-red-500" />
            <div className="text-2xl font-bold">{highRiskCount}</div>
            <div className="text-xs opacity-70 uppercase tracking-wide">High Risk Alerts</div>
          </div>
        </div>

        {/* --- THIS IS WHERE YOU SET THE CONTACT NUMBER --- */}
        <h3 className="text-xl font-bold mb-4 px-2 flex items-center gap-2">
          <HeartPulse className="w-6 h-6 text-red-500" /> Emergency Medical ID
        </h3>
        <div className={`rounded-xl shadow-lg p-6 mb-8 ${cardBg} border-l-4 border-red-500`}>
          <p className="text-sm opacity-70 mb-4">Fill this out to populate your SOS Emergency Card.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-bold mb-1">Blood Type</label>
              <select 
                value={tempData.bloodType}
                onChange={(e) => setTempData({...tempData, bloodType: e.target.value})}
                className={`w-full p-3 border rounded-lg ${inputBg}`}
              >
                <option value="">Select Type</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold mb-1">Known Conditions</label>
              <input 
                type="text" 
                value={tempData.conditions}
                onChange={(e) => setTempData({...tempData, conditions: e.target.value})}
                placeholder="e.g. Diabetes, Asthma"
                className={`w-full p-3 border rounded-lg ${inputBg}`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-bold mb-1">Emergency Contact Name</label>
              <input 
                type="text" 
                value={tempData.contactName}
                onChange={(e) => setTempData({...tempData, contactName: e.target.value})}
                placeholder="e.g. Mom, Spouse"
                className={`w-full p-3 border rounded-lg ${inputBg}`}
              />
            </div>
            <div>
              <label className="block text-sm font-bold mb-1">Contact Number</label>
              <input 
                type="tel" 
                value={tempData.contactNumber}
                onChange={(e) => setTempData({...tempData, contactNumber: e.target.value})}
                placeholder="+91 98765..."
                className={`w-full p-3 border rounded-lg ${inputBg}`}
              />
            </div>
          </div>

          <button 
            onClick={handleSaveEmergency}
            className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <Save className="w-5 h-5" /> Save Medical ID
          </button>
        </div>
        {/* --- END SECTION --- */}

        <h3 className="text-xl font-bold mb-4 px-2">Data Management</h3>
        <div className="space-y-4">
          <button 
            onClick={handleExportData}
            className={`w-full p-4 rounded-xl shadow flex items-center justify-between hover:opacity-90 transition-all ${cardBg} border border-blue-200 dark:border-blue-900`}
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <Download className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="text-left">
                <h4 className="font-bold">Export Health Data</h4>
                <p className="text-sm opacity-70">Download your history as a PDF</p>
              </div>
            </div>
            <span className="text-blue-500 font-semibold">Download</span>
          </button>

          <button 
            onClick={() => {
              if(window.confirm('Are you sure? This will delete all your history and logs permanently.')) {
                handleClearData();
              }
            }}
            className={`w-full p-4 rounded-xl shadow flex items-center justify-between hover:bg-red-50 dark:hover:bg-red-900/20 transition-all ${cardBg} border border-red-200 dark:border-red-900`}
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-red-100 dark:bg-red-900/50 rounded-lg">
                <Trash2 className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-red-600 dark:text-red-400">Clear All Data</h4>
                <p className="text-sm opacity-70">Permanently delete history & logs</p>
              </div>
            </div>
            <span className="text-red-500 font-semibold">Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;