
import React, { useState, useMemo } from 'react';
import { Car, Booking } from '../types';

interface BookingModalProps {
  car: Car;
  onClose: () => void;
  onConfirm: (bookingDetails: Omit<Booking, 'id' | 'userId'>) => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ car, onClose, onConfirm }) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayStr = today.toISOString().split('T')[0];
    
    const [pickupDate, setPickupDate] = useState(todayStr);
    const [returnDate, setReturnDate] = useState('');
    const [error, setError] = useState('');

    const totalPrice = useMemo(() => {
        if (!pickupDate || !returnDate) return 0;
        const start = new Date(pickupDate);
        const end = new Date(returnDate);
        if (end <= start) return 0;
        const diffTime = end.getTime() - start.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays * car.pricePerDay;
    }, [pickupDate, returnDate, car.pricePerDay]);

    const handleSubmit = () => {
        setError('');
        if (!pickupDate || !returnDate) {
            setError('Please select both pickup and return dates.');
            return;
        }
        if (new Date(returnDate) <= new Date(pickupDate)) {
            setError('Return date must be after the pickup date.');
            return;
        }

        onConfirm({
            carId: car.id,
            carName: car.name,
            carImageUrl: car.imageUrl,
            pickupDate,
            returnDate,
            totalPrice,
        });
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg p-8 w-full max-w-lg m-4 relative shadow-2xl">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white text-3xl font-light">&times;</button>
                <h2 className="text-3xl font-bold mb-4">Book: {car.name}</h2>
                <div className="md:flex md:space-x-6">
                    <img src={car.imageUrl} alt={car.name} className="w-full md:w-1/2 h-48 object-cover rounded-md mb-4 md:mb-0"/>
                    <div className="w-full md:w-1/2">
                        <p className="text-gray-400 mb-4">{car.type}</p>
                        <p className="text-2xl font-bold text-blue-400">${car.pricePerDay}<span className="text-base text-gray-300 font-normal">/day</span></p>
                    </div>
                </div>

                <div className="mt-6">
                    {error && <p className="bg-red-900/50 text-red-300 p-3 rounded mb-4 text-center text-sm">{error}</p>}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-gray-400 mb-2" htmlFor="pickupDate">Pickup Date</label>
                            <input
                                id="pickupDate"
                                type="date"
                                min={todayStr}
                                value={pickupDate}
                                onChange={(e) => { setPickupDate(e.target.value); setReturnDate(''); }}
                                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-400 mb-2" htmlFor="returnDate">Return Date</label>
                            <input
                                id="returnDate"
                                type="date"
                                min={pickupDate ? new Date(new Date(pickupDate).getTime() + 86400000).toISOString().split('T')[0] : todayStr}
                                value={returnDate}
                                onChange={(e) => setReturnDate(e.target.value)}
                                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                                disabled={!pickupDate}
                            />
                        </div>
                    </div>
                    {totalPrice > 0 && (
                        <div className="mt-6 text-center bg-gray-900/50 p-4 rounded-lg">
                            <p className="text-lg text-gray-300">Total Price:</p>
                            <p className="text-4xl font-extrabold text-blue-400">${totalPrice}</p>
                        </div>
                    )}
                    <button onClick={handleSubmit} className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition duration-300 disabled:bg-gray-500" disabled={totalPrice <= 0}>
                        Confirm Booking
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookingModal;
