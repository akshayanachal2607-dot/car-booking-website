
import React, { useState, useEffect } from 'react';
import { Booking } from '../types';

interface MyBookingsProps {
  userId: string;
}

const MyBookings: React.FC<MyBookingsProps> = ({ userId }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const userBookings: Booking[] = JSON.parse(localStorage.getItem(`bookings_${userId}`) || '[]');
      userBookings.sort((a, b) => new Date(b.pickupDate).getTime() - new Date(a.pickupDate).getTime());
      setBookings(userBookings);
    } catch (error) {
        console.error("Failed to parse bookings from localStorage", error);
    }
    setLoading(false);
  }, [userId]);

  if (loading) {
    return <div className="text-center text-xl">Loading your bookings...</div>;
  }

  if (bookings.length === 0) {
    return (
      <div className="text-center p-10 bg-gray-800 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-4">No Bookings Yet</h2>
        <p className="text-gray-400">You haven't booked any cars. Explore our fleet and find your next ride!</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-4xl font-extrabold text-center mb-12">My Bookings</h2>
      <div className="space-y-6">
        {bookings.map(booking => (
          <div key={booking.id} className="bg-gray-800 rounded-lg p-4 sm:p-6 md:flex items-center gap-6 shadow-lg hover:shadow-blue-500/10 transition-shadow duration-300">
            <img src={booking.carImageUrl} alt={booking.carName} className="w-full md:w-48 h-32 object-cover rounded-md mb-4 md:mb-0 flex-shrink-0" />
            <div className="flex-grow">
              <h3 className="text-xl sm:text-2xl font-bold">{booking.carName}</h3>
              <p className="text-gray-500 text-xs">Booking ID: {booking.id}</p>
            </div>
            <div className="text-left sm:text-right mt-4 md:mt-0 flex-shrink-0">
                <p className="font-semibold text-gray-300">{new Date(booking.pickupDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })} - {new Date(booking.returnDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</p>
                <p className="text-xl font-bold text-blue-400 mt-1">Total: ${booking.totalPrice}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookings;
