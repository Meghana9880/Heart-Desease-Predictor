import React from 'react';

// This is a new, self-contained component to render your chart.
function HistoryChart({ history = [] }) { // <-- FIX: Default prop ensures 'history' is always an array
  // Chart dimensions
  const chartHeight = 150;
  const barWidth = 30;
  const barMargin = 10;
  
  // Ensure history is an array before slicing
  const validHistory = Array.isArray(history) ? history : [];
  
  // We want to show oldest to newest, so we reverse the history for charting
  const chartData = validHistory.slice(0, 10).reverse(); // Show max 10 items, oldest first
  
  // Calculate total width based on the *actual data* we are showing
  const totalWidth = (barWidth + barMargin) * chartData.length;

  const getRiskColor = (color) => {
    switch (color) {
      case 'green':
        return '#22c55e'; // text-green-500
      case 'orange':
        return '#f97316'; // text-orange-500
      case 'red':
        return '#ef4444'; // text-red-500
      default:
        return '#6b7280'; // text-gray-500
    }
  };

  // Helper to check dark mode (assumes 'dark' class is on <html>)
  const isDarkMode = document.documentElement.classList.contains('dark');

  // If there is no data, don't try to render the chart SVG
  if (!chartData || chartData.length === 0) {
    return (
       <div className="w-full p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50 mb-4">
         <h3 className="font-bold text-lg mb-2">Your Risk Score Over Time</h3>
         <p className="text-sm opacity-70">No history yet. Complete an assessment to see your chart.</p>
       </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50 mb-4">
      <h3 className="font-bold text-lg mb-4">Your Risk Score Over Time</h3>
      <svg 
        width={totalWidth} 
        height={chartHeight + 40} // Extra space for labels
        className="block max-w-full"
      >
        <line x1="0" y1={chartHeight} x2={totalWidth} y2={chartHeight} stroke={isDarkMode ? "#374151" : "#e5e7eb"} strokeWidth="2" />
        
        {chartData.map((item, index) => {
          // Ensure score is a number, default to 0
          const score = typeof item.score === 'number' ? item.score : 0;
          const barHeight = (score / 100) * chartHeight;
          const x = index * (barWidth + barMargin);
          const y = chartHeight - barHeight;
          const barColor = getRiskColor(item.color);

          return (
            <g key={index}>
              {/* The bar */}
              <rect 
                x={x} 
                y={y} 
                width={barWidth} 
                height={barHeight} 
                fill={barColor} 
                rx="4" // Rounded corners
              />
              {/* The score text on top of the bar */}
              <text 
                x={x + barWidth / 2} 
                y={y - 5} 
                fill={barColor}
                textAnchor="middle"
                fontSize="12"
                fontWeight="bold"
              >
                {score}%
              </text>
              {/* The date label below the bar */}
              <text 
                x={x + barWidth / 2} 
                y={chartHeight + 20} 
                textAnchor="middle"
                fontSize="10"
                fill="currentColor"
                className="opacity-70"
              >
                {item.date ? item.date.split('/')[0] + '/' + item.date.split('/')[1] : 'N/A'}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default HistoryChart;