 import React from 'react';
import { Heart, History, CheckCircle } from 'lucide-react';
import HistoryChart from './HistoryChart'; // <-- ADD THIS LINE

function HistoryPage({ darkMode, setCurrentPage, predictionHistory }) {
  const theme = darkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-blue-50 to-red-50 text-gray-800';
  const cardBg = darkMode ? 'bg-gray-800' : 'bg-white';

  const getRiskColor = (color) => {
    switch (color) {
      case 'green':
        return 'text-green-500';
      case 'orange':
        return 'text-orange-500';
      case 'red':
        return 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

  const getRiskBg = (color) => {
    switch (color) {
      case 'green':
        return 'bg-green-100';
      case 'orange':
        return 'bg-orange-100';
      case 'red':
        return 'bg-red-100';
      default:
        return 'bg-gray-100';
    }
  };

  return (
    <div className={'min-h-screen p-4 ' + theme}>
      <div className="max-w-2xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col items-start mb-6">
          <button 
            onClick={() => setCurrentPage('home')} 
            className="mb-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            ← Back to Home
          </button>
          
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <History className="w-6 h-6" />
            Prediction History
          </h2>
        </div>

        {/* History List Section */}
        {predictionHistory.length === 0 ? (
          <div className={'text-center p-8 rounded-xl shadow ' + cardBg}>
            <p className="text-lg opacity-70">No predictions yet. Start your first assessment!</p>
          </div>
        ) : (
          <div className="space-y-4">

            {/* --- ADD THIS LINE TO SHOW THE CHART --- */}
            <HistoryChart history={predictionHistory} />

            {predictionHistory.map((item, idx) => (
              <div key={idx} className={'p-4 rounded-xl shadow-lg transition-all ' + cardBg}>
                <div className="flex items-start gap-4">
                  
                  {/* Icon Indicator */}
                  <div className={`p-3 rounded-full flex-shrink-0 ${getRiskBg(item.color)}`}>
                    <Heart 
                      className={`w-6 h-6 ${getRiskColor(item.color)}`} 
                      fill="currentColor" 
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className={`font-bold text-lg ${getRiskColor(item.color)}`}>
                        {item.score}% - {item.level}
                      </h3>
                      <span className="text-xs opacity-60 font-mono">{item.date}</span>
                    </div>

                    <p className="text-sm mb-3 opacity-80">
                      Next Check-up: <span className="font-semibold">{item.nextCheckup}</span>
                    </p>

                    <div className={'text-sm p-3 rounded-lg mt-2 ' + (darkMode ? 'bg-gray-700' : 'bg-gray-50')}>
                      <span className="font-semibold block mb-2">Recommendation:</span>
                      
                      {Array.isArray(item.recommendation) ? (
                        <ul className="space-y-2">
                          {item.recommendation.map((rec, recIdx) => (
                            <li key={recIdx} className="flex items-start gap-2">
                              <CheckCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${getRiskColor(item.color)}`} />
                              <span>{rec}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p>{item.recommendation}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default HistoryPage;