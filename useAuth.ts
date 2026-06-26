
import { useState, useEffect, useCallback } from 'react';
import { User } from '../types';

const STORAGE_KEYS = {
  USERS: 'luxe_ride_users',
  CURRENT_USER: 'luxe_ride_current_user',
};

const getUsers = (): User[] => {
  try {
    const users = localStorage.getItem(STORAGE_KEYS.USERS);
    return users ? JSON.parse(users) : [];
  } catch (error) {
    return [];
  }
};

const saveUsers = (users: User[]) => {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
};

export const useAuth = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const userJson = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
      if (userJson) {
        setCurrentUser(JSON.parse(userJson));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
    setLoading(false);
  }, []);

  const login = useCallback((email: string, password_input: string): { success: boolean; message: string } => {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password_input);

    if (user) {
      const { password, ...userToStore } = user;
      setCurrentUser(userToStore);
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(userToStore));
      return { success: true, message: 'Login successful!' };
    }
    return { success: false, message: 'Invalid email or password.' };
  }, []);

  const signup = useCallback((name: string, email: string, password_input: string): { success: boolean; message: string } => {
    const users = getUsers();
    if (users.some(u => u.email === email)) {
      return { success: false, message: 'An account with this email already exists.' };
    }
    
    const newUser: User = { id: Date.now().toString(), name, email, password: password_input };
    const newUsers = [...users, newUser];
    saveUsers(newUsers);

    const { password, ...userToStore } = newUser;
    setCurrentUser(userToStore);
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(userToStore));
    
    return { success: true, message: 'Account created successfully!' };
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }, []);

  return { currentUser, loading, login, signup, logout };
};
