import React from 'react';
import { BookOpen, Moon, Sun, TrendingUp, Droplet, Zap, HeartPulse, ShieldCheck } from 'lucide-react';

// Reusable content card component
function InfoCard({ icon, title, children, darkMode }) {
  const cardBg = darkMode ? 'bg-gray-800' : 'bg-white';
  const IconComponent = icon;
  
  return (
    <div className={`rounded-xl shadow-lg p-6 ${cardBg}`}>
      <div className="flex items-center gap-4 mb-4">
        <div className={`p-3 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-blue-100'}`}>
          <IconComponent className="w-6 h-6 text-blue-500" />
        </div>
        <h3 className="text-2xl font-bold">{title}</h3>
      </div>
      <div className="space-y-2 opacity-90">
        {children}
      </div>
    </div>
  );
}

// Main Learn Page component
function LearnPage({ darkMode, setDarkMode, setCurrentPage }) {
  const theme = darkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-blue-50 to-red-50 text-gray-800';
 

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
        
        {/* Header Section */}
        <div className="flex flex-col items-start mb-6">
          <button 
            onClick={() => setCurrentPage('home')} 
            className="mb-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            ← Back to Home
          </button>
          
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <BookOpen className="w-8 h-8" />
            Learn About Heart Health
          </h2>
        </div>

        {/* Info Cards Grid */}
        <div className="space-y-6">
          <InfoCard icon={HeartPulse} title="What is Cholesterol?" darkMode={darkMode}>
            <p>Cholesterol is a waxy substance found in your blood. Your body needs it to build healthy cells, but high levels can increase your risk of heart disease.</p>
            <p>High cholesterol can cause fatty deposits in your blood vessels, making it difficult for blood to flow through your arteries.</p>
          </InfoCard>

          <InfoCard icon={TrendingUp} title="Understanding BMI" darkMode={darkMode}>
            <p><strong>BMI (Body Mass Index)</strong> is a measure of body fat based on your height and weight. It's used to screen for weight categories that may lead to health problems.</p>
            <ul className="list-disc list-inside ml-2">
              <li><strong>Below 18.5:</strong> Underweight</li>
              <li><strong>18.5 - 24.9:</strong> Healthy Weight</li>
              <li><strong>25.0 - 29.9:</strong> Overweight</li>
              <li><strong>30.0 and Above:</strong> Obese</li>
            </ul>
          </InfoCard>

          <InfoCard icon={Droplet} title="Blood Sugar (Glucose)" darkMode={darkMode}>
            <p>Blood sugar is the main sugar found in your blood. It's your body's primary source of energy. Consistently high blood sugar (hyperglycemia) can damage nerves, blood vessels, and organs.</p>
            <p>A normal fasting blood sugar level is typically below 100 mg/dL.</p>
          </InfoCard>

          <InfoCard icon={Zap} title="Managing Stress" darkMode={darkMode}>
            <p>Chronic stress can contribute to long-term heart problems. When you're stressed, your body releases adrenaline, which can temporarily raise your blood pressure.</p>
            <p>Finding ways to manage stress, like exercise, meditation, or hobbies (like your stress log!), is crucial for heart health.</p>
          </InfoCard>
          
          <InfoCard icon={ShieldCheck} title="What is an ECG?" darkMode={darkMode}>
            <p>An <strong>Electrocardiogram (ECG)</strong> is a simple test that records the electrical activity of your heart. It's used to detect common heart problems.</p>
            <p>An "Abnormal" result, like in our assessment, can indicate various issues, such as an irregular heart rhythm (arrhythmia) or signs of a past heart attack.</p>
          </InfoCard>
        </div>
      </div>
    </div>
  );
}

export default LearnPage;