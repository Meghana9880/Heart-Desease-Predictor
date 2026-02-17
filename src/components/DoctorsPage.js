 import React from 'react';
import { MapPin, RefreshCw } from 'lucide-react'; // Removed unused Phone, Navigation

function DoctorsPage({ darkMode, setCurrentPage, userLocation, locationError, getUserLocation, openMapWithLocation }) {
  const theme = darkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-blue-50 to-red-50 text-gray-800';
  const cardBg = darkMode ? 'bg-gray-800' : 'bg-white';
  
  // --- MOCK DOCTORS LIST AND HELPER FUNCTIONS ARE NOW REMOVED ---
  // const mockDoctors = [ ... ];
  // const getDirections = (address) => { ... };
  // const callDoctor = (phone) => { ... };

  return (
    <div className={'min-h-screen p-4 ' + theme}>
      
      {/* Header Section */}
      <div className="flex items-center mb-6">
        <button 
          onClick={() => setCurrentPage('home')} 
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          ← Back
        </button>
        <h2 className="text-2xl font-bold ml-4">Find Nearby Cardiologists</h2>
      </div>

      {/* Location Status Section */}
      <div className={'rounded-xl shadow-lg p-6 mb-6 ' + cardBg}>
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-blue-500" />
          Your Location
        </h3>

        {!userLocation ? (
          // STATE 1: Location NOT found yet
          <div className="text-center py-4">
            <p className="mb-4">Click below to enable location access and find cardiologists near you in Bengaluru</p>
            
            <button 
              onClick={getUserLocation}
              className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 font-semibold transition-all shadow-md"
            >
              Get My Current Location
            </button>

            {locationError && (
              <div className="mt-4 p-4 bg-red-100 border border-red-300 text-red-700 rounded-lg text-left">
                <p className="font-bold flex items-center gap-2">⚠️ Location Error: {locationError}</p>
                <p className="mt-2 text-sm">To enable location:</p>
                <ul className="list-disc list-inside text-sm ml-2">
                  <li>Click the lock/location icon in the address bar</li>
                  <li>Select "Allow" for location permission</li>
                  <li>Refresh the page and try again</li>
                </ul>
              </div>
            )}
          </div>
        ) : (
          // STATE 2: Location FOUND
          <div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className={'p-3 rounded-lg ' + (darkMode ? 'bg-gray-700' : 'bg-gray-100')}>
                <p className="text-xs text-gray-500 uppercase">Latitude</p>
                <p className="font-mono font-bold">{userLocation.lat.toFixed(6)}</p>
              </div>
              <div className={'p-3 rounded-lg ' + (darkMode ? 'bg-gray-700' : 'bg-gray-100')}>
                <p className="text-xs text-gray-500 uppercase">Longitude</p>
                <p className="font-mono font-bold">{userLocation.lng.toFixed(6)}</p>
              </div>
            </div>

            <div className="p-3 bg-green-100 border border-green-300 text-green-800 rounded-lg mb-4 flex items-center gap-2">
              <span>✓</span> 
              <div>
                <p className="font-semibold">Location detected successfully!</p>
                <p className="text-sm">Showing doctors near you in Bengaluru, Karnataka</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                onClick={openMapWithLocation}
                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-bold"
              >
                <MapPin className="w-5 h-5" /> Open Google Maps to Find Doctors
              </button>
              <button 
                onClick={getUserLocation}
                className={'flex items-center justify-center gap-2 px-4 py-2 rounded-lg border ' + (darkMode ? 'border-gray-600 hover:bg-gray-700' : 'border-gray-300 hover:bg-gray-50')}
              >
                <RefreshCw className="w-4 h-4" /> Refresh
              </button>
            </div>
          </div>
        )}
      </div>

      {/* --- MOCK DOCTORS LIST REMOVED --- */}
      {/* The section that showed the fake doctors has been deleted. */}

    </div>
  );
}

export default DoctorsPage;