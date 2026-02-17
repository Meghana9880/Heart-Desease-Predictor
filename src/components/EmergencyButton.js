import React, { useState } from 'react';
import { AlertTriangle, Phone, MapPin, X } from 'lucide-react';

function EmergencyButton({ userLocation, emergencyData }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleCallAmbulance = () => {
    window.location.href = 'tel:108'; // 108 is the standard emergency number in India
  };

  const handleCallContact = () => {
    if (emergencyData?.contactNumber) {
      window.location.href = `tel:${emergencyData.contactNumber}`;
    } else {
      alert('No emergency contact saved in Profile.');
    }
  };

  const handleOpenHospitalMap = () => {
    if (userLocation) {
      // Opens Google Maps searching for hospitals near the user's location
      const url = `https://www.google.com/maps/search/hospitals+near+me/@${userLocation.lat},${userLocation.lng},15z`;
      window.open(url, '_blank');
    } else {
      // Fallback if location isn't detected yet
      window.open('https://www.google.com/maps/search/hospitals+near+me', '_blank');
    }
  };

  return (
    <>
      {/* Floating SOS Button - Bottom Left */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-50 bg-red-600 text-white p-4 rounded-full shadow-2xl hover:bg-red-700 transition-transform hover:scale-110 animate-pulse border-4 border-red-400"
        title="Emergency SOS"
      >
        <AlertTriangle className="w-8 h-8" />
      </button>

      {/* Full Screen Emergency Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[60] bg-red-600 bg-opacity-95 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white text-gray-900 rounded-2xl shadow-2xl max-w-md w-full overflow-hidden relative">
            
            {/* Close Button */}
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full hover:bg-gray-200"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>

            {/* Header */}
            <div className="bg-red-50 p-6 text-center border-b border-red-100">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-10 h-10 text-red-600" />
              </div>
              <h2 className="text-3xl font-bold text-red-600">EMERGENCY SOS</h2>
              <p className="text-gray-600 mt-1">Medical Assistance</p>
            </div>

            {/* Action Buttons */}
            <div className="p-6 space-y-4">
              <button 
                onClick={handleCallAmbulance}
                className="w-full flex items-center justify-center gap-3 bg-red-600 text-white py-4 rounded-xl font-bold text-xl hover:bg-red-700 shadow-lg active:scale-95 transition-all"
              >
                <Phone className="w-6 h-6 fill-current" />
                CALL AMBULANCE (108)
              </button>

              <button 
                onClick={handleOpenHospitalMap}
                className="w-full flex items-center justify-center gap-3 bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 shadow-lg active:scale-95 transition-all"
              >
                <MapPin className="w-6 h-6" />
                FIND NEAREST HOSPITAL
              </button>
            </div>

            {/* User Emergency Info */}
            <div className="bg-gray-50 p-6 border-t border-gray-200">
              <h3 className="text-sm font-bold text-gray-500 uppercase mb-3 tracking-wider">Medical ID Profile</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
                  <span className="text-xs text-gray-500 block">Blood Type</span>
                  <span className="text-xl font-bold text-red-600">{emergencyData?.bloodType || 'N/A'}</span>
                </div>
                
                <div className="p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
                  <span className="text-xs text-gray-500 block">Conditions</span>
                  <span className="text-sm font-bold text-gray-800">{emergencyData?.conditions || 'None'}</span>
                </div>
              </div>

              <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-xs text-yellow-800 block font-bold uppercase">Emergency Contact</span>
                    <div className="font-semibold text-gray-800">{emergencyData?.contactName || 'Not Set'}</div>
                    <div className="text-sm text-gray-600">{emergencyData?.contactNumber || ''}</div>
                  </div>
                  <button 
                    onClick={handleCallContact}
                    className="p-2 bg-green-500 text-white rounded-full hover:bg-green-600 shadow"
                    disabled={!emergencyData?.contactNumber}
                  >
                    <Phone className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}

export default EmergencyButton;