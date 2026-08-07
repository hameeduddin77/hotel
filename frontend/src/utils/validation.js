const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const PHONE_RE = /^[0-9+\-\s]{10,15}$/;

export const validateLogin = ({ email, password }) => {
  const errors = {};
  if (!email?.trim()) errors.email = "Email is required.";
  else if (!EMAIL_RE.test(email.trim())) errors.email = "Enter a valid email address.";
  if (!password) errors.password = "Password is required.";
  else if (password.length < 6) errors.password = "Password must be at least 6 characters.";
  return errors;
};

export const validateRegister = (values) => {
  const errors = validateLogin(values);
  if (!values.name?.trim()) errors.name = "Full name is required.";
  else if (values.name.trim().length < 3) errors.name = "Name must be at least 3 characters.";
  if (!values.phone?.trim()) errors.phone = "Phone number is required.";
  else if (!PHONE_RE.test(values.phone.trim())) errors.phone = "Enter a valid phone number.";
  if (values.confirmPassword !== values.password)
    errors.confirmPassword = "Passwords do not match.";
  return errors;
};

export const validateBooking = (values) => {
  const errors = {};
  if (!values.fullName?.trim()) errors.fullName = "Guest name is required.";
  if (!values.email?.trim()) errors.email = "Email is required.";
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (!values.phone?.trim()) errors.phone = "Phone number is required.";
  else if (!PHONE_RE.test(values.phone.trim())) errors.phone = "Enter a valid phone number.";
  if (!values.checkIn) errors.checkIn = "Select a check-in date.";
  if (!values.checkOut) errors.checkOut = "Select a check-out date.";
  if (values.checkIn && values.checkOut && new Date(values.checkOut) <= new Date(values.checkIn))
    errors.checkOut = "Check-out must be after check-in.";
  if (!values.guests || Number(values.guests) < 1) errors.guests = "At least one guest is required.";
  else if (Number(values.guests) > 12) errors.guests = "Maximum 12 guests per booking.";
  if (!values.rooms || Number(values.rooms) < 1) errors.rooms = "At least one room is required.";
  return errors;
};
