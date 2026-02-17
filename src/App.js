 import React, { useState, useEffect } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import LoginPage from './components/LoginPage';
import HomePage from './components/HomePage';
import AssessmentPage from './components/AssessmentPage';
import HistoryPage from './components/HistoryPage';
import DoctorsPage from './components/DoctorsPage';
import LearnPage from './components/LearnPage';
import AiAssistantPage from './components/AiAssistantPage';
import ProfilePage from './components/ProfilePage';
import EmergencyButton from './components/EmergencyButton'; // <-- 1. IMPORT THIS

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('login');
  const [prediction, setPrediction] = useState(null);
  const [predictionHistory, setPredictionHistory] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const [stressLog, setStressLog] = useState([]);
  
  // --- NEW STATE FOR EMERGENCY DATA ---
  const [emergencyData, setEmergencyData] = useState({
    bloodType: '',
    contactName: '',
    contactNumber: '',
    conditions: ''
  });
  // --- END NEW STATE ---

  const [formData, setFormData] = useState({
    cholesterol: '', heartRate: '', bloodSugar: '', weight: '', height: '',
    ecg: 'Normal', chestPain: 'Typical Angina', exerciseAngina: 'No'
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleLogin = (userData) => { setUser(userData); setCurrentPage('home'); };
  const handleLogout = () => {
    setUser(null); setPrediction(null);
    setFormData({ cholesterol: '', heartRate: '', bloodSugar: '', weight: '', height: '', ecg: 'Normal', chestPain: 'Typical Angina', exerciseAngina: 'No' });
    setPredictionHistory([]); setUserLocation(null); setLocationError(null); setStressLog([]);
    setCurrentPage('login');
  };

  const handleLogStress = (level) => {
    const today = new Date().toLocaleDateString('en-GB');
    const newLogEntry = { date: today, level: level };
    const existingEntryIndex = stressLog.findIndex(log => log.date === today);
    if (existingEntryIndex !== -1) {
      const updatedLog = [...stressLog]; updatedLog[existingEntryIndex] = newLogEntry; setStressLog(updatedLog);
    } else { setStressLog([newLogEntry, ...stressLog]); }
  };

  const handleExportData = () => {
    const doc = new jsPDF();
    doc.setFontSize(18); doc.text("Heart Health History Report", 14, 22);
    doc.setFontSize(11); doc.setTextColor(100); doc.text(`Patient Name: ${user?.name || 'Guest'}`, 14, 30); doc.text(`Date Generated: ${new Date().toLocaleDateString()}`, 14, 36);
    const tableColumn = ["Date", "Risk Score", "Risk Level", "BMI", "Next Checkup"];
    const tableRows = [];
    predictionHistory.forEach(item => {
      const rowData = [item.date, item.score + "%", item.level, item.bmi, item.nextCheckup];
      tableRows.push(rowData);
    });
    autoTable(doc, { head: [tableColumn], body: tableRows, startY: 45, theme: 'grid', headStyles: { fillColor: [66, 135, 245] }, });
    doc.save("heart_health_report.pdf");
  };

  const handleClearData = () => {
    if(window.confirm('Are you sure? This will delete all your history and logs permanently.')) {
      setPredictionHistory([]); setStressLog([]); setPrediction(null);
      setFormData({ cholesterol: '', heartRate: '', bloodSugar: '', weight: '', height: '', ecg: 'Normal', chestPain: 'Typical Angina', exerciseAngina: 'No' });
      alert("All health data has been cleared.");
    }
  };

  const getUserLocation = () => {
    setLocationError(null);
    if (!navigator.geolocation) { setLocationError('Geolocation is not supported by your browser'); return; }
    navigator.geolocation.getCurrentPosition(
      (position) => { setUserLocation({ lat: position.coords.latitude, lng: position.coords.longitude }); setLocationError(null); },
      (error) => { setLocationError(error.message); },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const openMapWithLocation = () => {
    if (userLocation) {
      const url = `https://www.google.com/maps/search/cardiologist/@${userLocation.lat},${userLocation.lng},14z`;
      window.open(url, '_blank');
    } else { console.error("Location not found."); setLocationError("Location not found. Click 'Refresh Location' first."); }
  };

  const predictHeartDisease = () => {
    const { cholesterol, heartRate, bloodSugar, weight, height, ecg, chestPain, exerciseAngina } = formData;
    const parsedWeight = parseFloat(weight) || 0;
    const parsedHeight = parseFloat(height) || 0;
    const bmi = (parsedWeight > 0 && parsedHeight > 0) ? (parsedWeight / ((parsedHeight / 100) ** 2)) : 'N/A';
    let score = 0;
    const parsedChol = parseFloat(cholesterol) || 0; const parsedHR = parseFloat(heartRate) || 0; const parsedSugar = parseFloat(bloodSugar) || 0;
    score += parsedChol ? Math.min(parsedChol / 8, 30) : 0; 
    if (parsedHR > 100) score += 15; else if (parsedHR > 80) score += 5;
    score += parsedSugar > 120 ? 10 : 0; 
    if (bmi !== 'N/A') { if (bmi > 30) score += 20; else if (bmi >= 25) score += 10; }
    if (ecg && ecg.toLowerCase().includes('abnormal')) score += 10;
    if (chestPain && chestPain.toLowerCase().includes('typical')) score += 10;
    if (exerciseAngina && exerciseAngina.toLowerCase() === 'yes') score += 15;
    const riskScore = Math.min(Math.round(score), 99);

    let riskLevel = 'Low Risk'; let riskColor = 'green'; let nextCheckup = '1 Year';
    let recommendationList = ['Maintain balanced diet.', 'Exercise 150 mins/week.', 'Monitor BP annually.', 'Manage stress.', 'Avoid smoking.'];

    if (riskScore > 70) {
      riskLevel = 'High Risk'; riskColor = 'red'; nextCheckup = 'Immediate';
      recommendationList = ['See cardiologist immediately.', 'Strict low-sodium diet.', 'Avoid strenuous activity.', 'Discuss meds with doctor.', 'No smoking.'];
    } else if (riskScore > 30) {
      riskLevel = 'Moderate Risk'; riskColor = 'orange'; nextCheckup = '6 Months';
      recommendationList = ['Consult doctor.', 'Reduce salt.', 'Increase fiber.', '30 mins exercise/day.', 'Checkup in 6 months.'];
    }

    const newPrediction = { score: riskScore, level: riskLevel, color: riskColor, bmi: (bmi !== 'N/A') ? bmi.toFixed(1) : 'N/A', date: new Date().toLocaleDateString('en-GB'), recommendation: recommendationList, nextCheckup };
    setPrediction(newPrediction); setPredictionHistory([newPrediction, ...predictionHistory]);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'login': return <LoginPage onLogin={handleLogin} darkMode={darkMode} setDarkMode={setDarkMode} />;
      case 'home': return <HomePage darkMode={darkMode} setDarkMode={setDarkMode} setCurrentPage={setCurrentPage} prediction={prediction} handleLogout={handleLogout} user={user} stressLog={stressLog} handleLogStress={handleLogStress} />;
      case 'assessment': return <AssessmentPage darkMode={darkMode} setDarkMode={setDarkMode} setCurrentPage={setCurrentPage} formData={formData} setFormData={setFormData} prediction={prediction} setPrediction={setPrediction} predictHeartDisease={predictHeartDisease} />;
      case 'history': return <HistoryPage darkMode={darkMode} setCurrentPage={setCurrentPage} predictionHistory={predictionHistory} stressLog={stressLog} />;
      case 'doctors': return <DoctorsPage darkMode={darkMode} setCurrentPage={setCurrentPage} userLocation={userLocation} locationError={locationError} getUserLocation={getUserLocation} openMapWithLocation={openMapWithLocation} />;
      case 'learn': return <LearnPage darkMode={darkMode} setDarkMode={setDarkMode} setCurrentPage={setCurrentPage} />;
      case 'ai-chat': return <AiAssistantPage darkMode={darkMode} setDarkMode={setDarkMode} setCurrentPage={setCurrentPage} user={user} />;
      case 'profile': return <ProfilePage darkMode={darkMode} setDarkMode={setDarkMode} setCurrentPage={setCurrentPage} user={user} predictionHistory={predictionHistory} stressLog={stressLog} handleExportData={handleExportData} handleClearData={handleClearData} emergencyData={emergencyData} setEmergencyData={setEmergencyData} />;
      default: return <LoginPage onLogin={handleLogin} darkMode={darkMode} setDarkMode={setDarkMode} />;
    }
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      {renderPage()}
      
      {/* --- 2. RENDER SOS BUTTON GLOBALLY (Visible if logged in) --- */}
      {currentPage !== 'login' && (
        <EmergencyButton userLocation={userLocation} emergencyData={emergencyData} />
      )}
      {/* ---------------------------------------------------------- */}
    </div>
  );
}

export default App;