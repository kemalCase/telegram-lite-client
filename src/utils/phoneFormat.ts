/**
 * Cleans the phone number by removing all non-numeric characters.
 */
export const cleanPhone = (phone: string): string => {
  return phone.replace(/\D/g, "");
};

/**
 * Basic validation of the phone number.
 * Telegram generally requires 7 to 15 digits (international standard).
 */
export const isValidPhone = (phone: string): boolean => {
  const cleaned = cleanPhone(phone);
  return cleaned.length >= 7 && cleaned.length <= 15;
};

/**
 * Displays the phone number in a user-friendly format.
 */
export const formatPhoneForDisplay = (phone: string): string => {
  const cleaned = cleanPhone(phone);
  if (!cleaned) return phone;
  return `+${cleaned}`;
};
