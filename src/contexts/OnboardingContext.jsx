import { createContext, useContext, useState, useEffect } from 'react';

const OnboardingContext = createContext();

export function useOnboarding() {
  return useContext(OnboardingContext);
}

export function OnboardingProvider({ children }) {
  const [data, setData] = useState({
    // Personal Information
    fullName: '',
    dateOfBirth: '',
    gender: '',
    phoneNumber: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    // Professional Information
    occupation: '',
    companyName: '',
    experience: '',
    // Account Information
    email: '',
    password: '',
    confirmPassword: '',
    // Preferences
    notifications: false,
    promotions: false,
    bio: '',
    // Metadata
    dateRegistered: ''
  });

  const [allUsers, setAllUsers] = useState([]);
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);

  // Load users from localStorage on mount
  useEffect(() => {
    const savedUsers = localStorage.getItem('onboardingUsers');
    if (savedUsers) {
      setAllUsers(JSON.parse(savedUsers));
    }
  }, []);

  const update = (stepData) => {
    setData((prev) => ({ ...prev, ...stepData }));
  };

  const saveUser = () => {
    const newUser = {
      ...data,
      dateRegistered: new Date().toLocaleDateString(),
      id: Date.now()
    };
    const updatedUsers = [...allUsers, newUser];
    setAllUsers(updatedUsers);
    localStorage.setItem('onboardingUsers', JSON.stringify(updatedUsers));
    // Reset form
    setData({
      fullName: '',
      dateOfBirth: '',
      gender: '',
      phoneNumber: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
      occupation: '',
      companyName: '',
      experience: '',
      email: '',
      password: '',
      confirmPassword: '',
      notifications: false,
      promotions: false,
      bio: ''
    });
  };

  const handleAdminLogout = () => {
    setAdminLoggedIn(false);
  };

  const deleteUser = (userId) => {
    const updatedUsers = allUsers.filter(user => user.id !== userId);
    setAllUsers(updatedUsers);
    localStorage.setItem('onboardingUsers', JSON.stringify(updatedUsers));
  };

  const value = {
    data,
    update,
    allUsers,
    saveUser,
    adminLoggedIn,
    setAdminLoggedIn,
    handleAdminLogout,
    deleteUser
  };

  return (
    <OnboardingContext.Provider value={value}>
      {children}
    </OnboardingContext.Provider>
  );
}
