// Validation utility functions for TravAir forms

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.trim()) {
    return 'Email is required';
  } else if (!emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }
  return '';
};

export const validateName = (name, fieldName = 'Name') => {
  const nameRegex = /^[a-zA-Z\s]+$/;
  if (!name.trim()) {
    return `${fieldName} is required`;
  } else if (name.trim().length < 2) {
    return `${fieldName} must be at least 2 characters long`;
  } else if (!nameRegex.test(name)) {
    return `${fieldName} can only contain letters and spaces`;
  }
  return '';
};

export const validatePassword = (password) => {
  if (!password) {
    return 'Password is required';
  } else if (password.length < 8) {
    return 'Password must be at least 8 characters long';
  } else if (!/(?=.*[a-z])/.test(password)) {
    return 'Password must contain at least one lowercase letter';
  } else if (!/(?=.*[A-Z])/.test(password)) {
    return 'Password must contain at least one uppercase letter';
  } else if (!/(?=.*\d)/.test(password)) {
    return 'Password must contain at least one number';
  }
  return '';
};

export const validatePhone = (phone) => {
  const phoneRegex = /^[+]?[\d\s\-()]{10,15}$/;
  if (!phone.trim()) {
    return 'Phone number is required';
  } else if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
    return 'Please enter a valid phone number (10-15 digits)';
  }
  return '';
};

export const validatePassport = (passport) => {
  const passportRegex = /^[A-Z0-9]{6,12}$/;
  if (!passport.trim()) {
    return 'Passport number is required';
  } else if (!passportRegex.test(passport.toUpperCase())) {
    return 'Passport number must be 6-12 alphanumeric characters';
  }
  return '';
};

export const validateDateOfBirth = (dateOfBirth) => {
  if (!dateOfBirth) {
    return 'Date of birth is required';
  }
  
  const birthDate = new Date(dateOfBirth);
  const today = new Date();
  const age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (birthDate > today) {
    return 'Date of birth cannot be in the future';
  } else if (age < 2 || (age === 2 && monthDiff < 0)) {
    return 'Passenger must be at least 2 years old';
  } else if (age > 120) {
    return 'Please enter a valid date of birth';
  }
  
  return '';
};

export const validateMessage = (message) => {
  if (!message.trim()) {
    return 'Message is required';
  } else if (message.trim().length < 10) {
    return 'Message must be at least 10 characters long';
  } else if (message.trim().length > 1000) {
    return 'Message must not exceed 1000 characters';
  }
  return '';
};

export const validateFlightNumber = (flightNumber) => {
  const flightRegex = /^[A-Z]{2,3}[0-9]{1,4}$/;
  if (!flightNumber.trim()) {
    return 'Flight number is required';
  } else if (!flightRegex.test(flightNumber.toUpperCase())) {
    return 'Flight number must be in format like AA123 or ABC1234';
  }
  return '';
};

export const validatePrice = (price) => {
  const numPrice = parseFloat(price);
  if (!price) {
    return 'Price is required';
  } else if (isNaN(numPrice) || numPrice <= 0) {
    return 'Price must be a positive number';
  } else if (numPrice > 100000) {
    return 'Price cannot exceed ₹100,000';
  }
  return '';
};

export const validateSeats = (seats) => {
  const numSeats = parseInt(seats);
  if (!seats) {
    return 'Number of seats is required';
  } else if (isNaN(numSeats) || numSeats <= 0) {
    return 'Number of seats must be a positive integer';
  } else if (numSeats > 500) {
    return 'Number of seats cannot exceed 500';
  }
  return '';
};

export const validateFlightTimes = (departureTime, arrivalTime) => {
  const errors = {};
  
  if (!departureTime) {
    errors.departureTime = 'Departure time is required';
  }
  
  if (!arrivalTime) {
    errors.arrivalTime = 'Arrival time is required';
  }
  
  if (departureTime && arrivalTime) {
    const departure = new Date(departureTime);
    const arrival = new Date(arrivalTime);
    const now = new Date();
    
    if (departure <= now) {
      errors.departureTime = 'Departure time must be in the future';
    }
    
    if (arrival <= departure) {
      errors.arrivalTime = 'Arrival time must be after departure time';
    }
    
    const timeDiff = arrival - departure;
    const hoursDiff = timeDiff / (1000 * 60 * 60);
    
    if (hoursDiff > 24) {
      errors.arrivalTime = 'Flight duration cannot exceed 24 hours';
    }
  }
  
  return errors;
};

export const validateLocation = (location, fieldName) => {
  if (!location.trim()) {
    return `${fieldName} is required`;
  } else if (location.trim().length < 2) {
    return `${fieldName} must be at least 2 characters long`;
  } else if (location.trim().length > 50) {
    return `${fieldName} must not exceed 50 characters`;
  }
  return '';
};

export const validateRequired = (value, fieldName) => {
  if (!value || !value.toString().trim()) {
    return `${fieldName} is required`;
  }
  return '';
};
