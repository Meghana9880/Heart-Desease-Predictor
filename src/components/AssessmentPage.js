 import React from 'react';
import { Heart, Moon, Sun, TrendingUp, Calendar } from 'lucide-react';

// Make sure this component is exported as default
function AssessmentPage({ darkMode, setDarkMode, setCurrentPage, formData, setFormData, prediction, setPrediction, predictHeartDisease }) {
  const theme = darkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-blue-50 to-red-50 text-gray-800';
  const cardBg = darkMode ? 'bg-gray-800' : 'bg-white';
  const inputBg = darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300';

  return (
    <div className={'min-h-screen p-4 ' + theme}>
      
      {/* Theme Toggle */}
      <button 
        onClick={() => setDarkMode(!darkMode)} 
        className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      >
        {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
      </button>
      
      <div className="max-w-3xl mx-auto">
        
        {/* Back Button */}
        <button 
          onClick={() => setCurrentPage('home')} 
          className="mb-6 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          ← Back
        </button>
        
        <h1 className="text-3xl font-bold mb-6 text-center">Health Assessment</h1>

        {!prediction ? (
          // FORM SECTION
          <div className={'rounded-xl shadow-lg p-8 ' + cardBg}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Cholesterol */}
              <div>
                <label className="block text-sm font-bold mb-2 ml-1">Cholesterol (mg/dL)</label>
                <input 
                  type="number" 
                  value={formData.cholesterol} 
                  onChange={(e) => setFormData({...formData, cholesterol: e.target.value})} 
                  className={'w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none ' + inputBg} 
                  placeholder="200" 
                />
              </div>
              
              {/* Heart Rate */}
              <div>
                <label className="block text-sm font-bold mb-2 ml-1">Heart Rate (bpm)</label>
                <input 
                  type="number" 
                  value={formData.heartRate} 
                  onChange={(e) => setFormData({...formData, heartRate: e.target.value})} 
                  className={'w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none ' + inputBg} 
                  placeholder="72" 
                />
              </div>
              
              {/* Blood Sugar */}
              <div>
                <label className="block text-sm font-bold mb-2 ml-1">Blood Sugar (mg/dL)</label>
                <input 
                  type="number" 
                  value={formData.bloodSugar} 
                  onChange={(e) => setFormData({...formData, bloodSugar: e.target.value})} 
                  className={'w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none ' + inputBg} 
                  placeholder="90" 
                />
              </div>
              
              {/* Weight */}
              <div>
                <label className="block text-sm font-bold mb-2 ml-1">Weight (kg)</label>
                <input 
                  type="number" 
                  value={formData.weight} 
                  onChange={(e) => setFormData({...formData, weight: e.target.value})} 
                  className={'w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none ' + inputBg} 
                  placeholder="70" 
                />
              </div>
              
              {/* Height */}
              <div>
                <label className="block text-sm font-bold mb-2 ml-1">Height (cm)</label>
                <input 
                  type="number" 
                  value={formData.height} 
                  onChange={(e) => setFormData({...formData, height: e.target.value})} 
                  className={'w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none ' + inputBg} 
                  placeholder="170" 
                />
              </div>
              
              {/* ECG Results */}
              <div>
                <label className="block text-sm font-bold mb-2 ml-1">ECG Results</label>
                <select 
                  value={formData.ecg} 
                  onChange={(e) => setFormData({...formData, ecg: e.target.value})} 
                  className={'w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none ' + inputBg}
                >
                  <option value="Normal">Normal</option>
                  <option value="Abnormal">Abnormal</option>
                </select>
              </div>
              
              {/* Chest Pain Type */}
              <div>
                <label className="block text-sm font-bold mb-2 ml-1">Chest Pain Type</label>
                <select 
                  value={formData.chestPain} 
                  onChange={(e) => setFormData({...formData, chestPain: e.target.value})} 
                  className={'w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none ' + inputBg}
                >
                  <option value="Typical Angina">Typical Angina</option>
                  <option value="Atypical Angina">Atypical Angina</option>
                  <option value="Non-Anginal Pain">Non-Anginal Pain</option>
                  <option value="Asymptomatic">Asymptomatic</option>
                </select>
              </div>
              
              {/* Exercise Induced Angina */}
              <div>
                <label className="block text-sm font-bold mb-2 ml-1">Exercise-Induced Angina</label>
                <select 
                  value={formData.exerciseAngina} 
                  onChange={(e) => setFormData({...formData, exerciseAngina: e.target.value})} 
                  className={'w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none ' + inputBg}
                >
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>

            </div>

            <div className="mt-8">
              <button 
                onClick={predictHeartDisease} 
                className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/30"
              >
                Predict Heart Disease Risk
              </button>
            </div>
          </div>

        ) : (
          // RESULTS SECTION
          <div className={'rounded-xl shadow-lg p-8 text-center ' + cardBg}>
            <h2 className="text-2xl font-bold mb-6">Assessment Results</h2>
            
            <div className={'inline-block p-8 rounded-full mb-6 ' + (prediction.color === 'green' ? 'bg-green-100' : prediction.color === 'orange' ? 'bg-orange-100' : 'bg-red-100')}>
              <Heart className={'w-24 h-24 ' + (prediction.color === 'green' ? 'text-green-500' : prediction.color === 'orange' ? 'text-orange-500' : 'text-red-500')} fill="currentColor" />
            </div>

            <div className="text-5xl font-bold mb-2">{prediction.score}%</div>
            <p className={'text-2xl font-semibold mb-8 ' + (prediction.color === 'green' ? 'text-green-500' : prediction.color === 'orange' ? 'text-orange-500' : 'text-red-5m00')}>
              {prediction.level}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8 max-w-md mx-auto">
              <div className={'p-4 rounded-lg ' + (darkMode ? 'bg-gray-700' : 'bg-gray-100')}>
                <TrendingUp className="w-6 h-6 mx-auto mb-2 text-blue-500" />
                <div className="text-sm opacity-70">BMI</div>
                <div className="font-bold text-lg">{prediction.bmi}</div>
              </div>
              <div className={'p-4 rounded-lg ' + (darkMode ? 'bg-gray-700' : 'bg-gray-100')}>
                <Calendar className="w-6 h-6 mx-auto mb-2 text-purple-500" />
                <div className="text-sm opacity-7Positron">Date</div>
                <div className="font-bold text-lg">{prediction.date}</div>
              </div>
            </div>

            <div className="space-y-4 text-left max-w-xl mx-auto mb-8">
              <div className={'p-4 rounded-lg border-l-4 ' + (darkMode ? 'bg-gray-700 border-blue-500' : 'bg-blue-50 border-blue-500')}>
                <h4 className="font-bold mb-1">Recommendation</h4>
                <p>{prediction.recommendation}</p>
              </div>
              
              <div className={'p-4 rounded-lg border-l-4 ' + (darkMode ? 'bg-gray-700 border-purple-500' : 'bg-purple-50 border-purple-500')}>
                <h4 className="font-bold mb-1">Next Check-up</h4>
                <p>{prediction.nextCheckup}</p>
              </div>
            </div>

            <button 
              onClick={() => { setPrediction(null); setCurrentPage('home'); }} 
              className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 font-semibold transition-colors"
            >
              Back to Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AssessmentPage;