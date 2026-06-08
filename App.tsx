
import React, { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import Header from './components/Header';
import CarList from './components/CarList';
import MyBookings from './components/MyBookings';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import BookingModal from './components/BookingModal';
import { Car, Booking } from './types';

const HomeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
);

const BookingsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
);


function App() {
  const { currentUser, login, signup, logout, loading } = useAuth();
  const [view, setView] = useState<'home' | 'bookings'>('home');

  const [isAuthModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [isBookingModalOpen, setBookingModalOpen] = useState(false);
  
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleOpenAuthModal = (mode: 'signin' | 'signup') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleBookNowClick = (car: Car) => {
    if (currentUser) {
      setSelectedCar(car);
      setBookingModalOpen(true);
    } else {
      handleOpenAuthModal('signin');
      showNotification('Please sign in to book a car.');
    }
  };
  
  const handleConfirmBooking = (bookingDetails: Omit<Booking, 'id' | 'userId'>) => {
    if (!currentUser) return;

    const newBooking: Booking = {
      ...bookingDetails,
      id: Date.now().toString(),
      userId: currentUser.id,
    };
    
    const existingBookings: Booking[] = JSON.parse(localStorage.getItem(`bookings_${currentUser.id}`) || '[]');
    localStorage.setItem(`bookings_${currentUser.id}`, JSON.stringify([...existingBookings, newBooking]));
    
    setBookingModalOpen(false);
    showNotification('Booking confirmed successfully!');
    setView('bookings');
  };

  const renderContent = () => {
    if (loading) {
      return <div className="text-center p-10 text-xl">Initializing Session...</div>;
    }
    switch (view) {
      case 'home':
        return <CarList onBookNow={handleBookNowClick} />;
      case 'bookings':
        if (currentUser) {
          return <MyBookings userId={currentUser.id} />;
        }
        return (
          <div className="text-center p-10 bg-gray-800 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-4">Please Sign In</h2>
            <p className="mb-4 text-gray-400">You need to be signed in to view your bookings.</p>
            <button onClick={() => handleOpenAuthModal('signin')} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-transform transform hover:scale-105">
              Sign In
            </button>
          </div>
        );
      default:
        return <CarList onBookNow={handleBookNowClick} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-gray-100">
      <Header 
        currentUser={currentUser}
        onSignIn={() => handleOpenAuthModal('signin')}
        onSignUp={() => handleOpenAuthModal('signup')}
        onLogout={() => { logout(); setView('home'); }}
      />
      <main className="flex-grow container mx-auto px-4 py-8">
        {currentUser && !loading && (
          <div className="flex justify-center mb-8">
            <div className="flex space-x-1 bg-gray-800 p-1 rounded-lg">
              <button 
                onClick={() => setView('home')} 
                className={`px-4 py-2 rounded-md text-sm font-medium flex items-center transition-colors ${view === 'home' ? 'bg-blue-600 text-white shadow' : 'text-gray-300 hover:bg-gray-700'}`}
              >
                <HomeIcon/> Cars
              </button>
              <button 
                onClick={() => setView('bookings')} 
                className={`px-4 py-2 rounded-md text-sm font-medium flex items-center transition-colors ${view === 'bookings' ? 'bg-blue-600 text-white shadow' : 'text-gray-300 hover:bg-gray-700'}`}
              >
                <BookingsIcon /> My Bookings
              </button>
            </div>
          </div>
        )}
        {renderContent()}
      </main>
      <Footer />
      {isAuthModalOpen && (
        <AuthModal 
          mode={authMode}
          onClose={() => setAuthModalOpen(false)}
          onLogin={login}
          onSignup={signup}
          setMode={setAuthMode}
          showNotification={showNotification}
        />
      )}
      {isBookingModalOpen && selectedCar && (
        <BookingModal
          car={selectedCar}
          onClose={() => setBookingModalOpen(false)}
          onConfirm={handleConfirmBooking}
        />
      )}
      {notification && (
        <div className="fixed bottom-5 right-5 bg-green-600 text-white py-2 px-4 rounded-lg shadow-lg animate-bounce z-50">
          {notification}
        </div>
      )}
    </div>
  );
}

export default App;
