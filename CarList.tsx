
import React from 'react';
import { CAR_DATA } from '../constants';
import { Car } from '../types';

interface CarCardProps {
  car: Car;
  onBookNow: (car: Car) => void;
}

const CarCard: React.FC<CarCardProps> = ({ car, onBookNow }) => (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-blue-500/20 transform hover:-translate-y-1 transition-all duration-300 flex flex-col">
        <img src={car.imageUrl} alt={car.name} className="w-full h-56 object-cover" />
        <div className="p-6 flex flex-col flex-grow">
            <h3 className="text-2xl font-bold mb-2">{car.name}</h3>
            <p className="text-gray-400 mb-4">{car.type}</p>
            <div className="mb-4">
                <p className="text-lg font-semibold"><span className="text-3xl font-extrabold text-blue-400">${car.pricePerDay}</span>/day</p>
            </div>
            <div className="mb-4 space-y-2 flex-grow">
                {car.features.slice(0, 3).map(feature => (
                    <div key={feature} className="flex items-center text-gray-300 text-sm">
                        <svg className="w-4 h-4 mr-2 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                        <span>{feature}</span>
                    </div>
                ))}
            </div>
            <button
                onClick={() => onBookNow(car)}
                className="mt-auto w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition duration-300"
            >
                Book Now
            </button>
        </div>
    </div>
);

interface CarListProps {
  onBookNow: (car: Car) => void;
}

const CarList: React.FC<CarListProps> = ({ onBookNow }) => {
  return (
    <div>
        <h2 className="text-4xl font-extrabold text-center mb-2">Our Fleet</h2>
        <p className="text-center text-gray-400 mb-12">Choose from our selection of world-class vehicles.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CAR_DATA.map(car => (
                <CarCard key={car.id} car={car} onBookNow={onBookNow} />
            ))}
        </div>
    </div>
  );
};

export default CarList;
