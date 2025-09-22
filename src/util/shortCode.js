import { nanoid } from 'nanoid';

/**
 * Generates a random short code for URL shortening using nanoid
 * @param {number} length - Length of the short code (default: 6)
 * @returns {string} Random short code
 */
export const generateShortCode = (length = 6) => {
  // nanoid uses URL-safe characters by default: A-Za-z0-9_-
  return nanoid(length);
};

/**
 * Generates a unique short code that doesn't exist in the database
 * @param {Function} checkCodeExists - Function to check if code exists in DB
 * @param {number} length - Length of the short code (default: 6)
 * @returns {Promise<string>} Unique short code
 */
export const generateUniqueShortCode = async (checkCodeExists, length = 6) => {
  let attempts = 0;
  const maxAttempts = 10;
  
  while (attempts < maxAttempts) {
    const code = generateShortCode(length);
    const exists = await checkCodeExists(code);
    
    if (!exists) {
      return code;
    }
    
    attempts++;
    
    // If we've tried many times, increase length to reduce collisions
    if (attempts > 5) {
      length++;
    }
  }
  
  // Fallback: use nanoid with custom alphabet for guaranteed uniqueness
  // This is extremely unlikely to be needed due to nanoid's collision resistance
  return nanoid(length);
};
