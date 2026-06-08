
export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Only stored in the 'users' list in localStorage, not in current user state
}

export interface Car {
  id: number;
  name: string;
  type: string;
  pricePerDay: number;
  imageUrl: string;
  features: string[];
}

export interface Booking {
  id: string;
  userId: string;
  carId: number;
  carName: string;
  carImageUrl: string;
  pickupDate: string;
  returnDate: string;
  totalPrice: number;
}
