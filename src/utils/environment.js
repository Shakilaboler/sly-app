// src/utils/environment.js
// Environment management utilities

/**
 * Get environment variable with fallback
 * @param {string} key - The environment variable key
 * @param {*} fallback - Fallback value if not found
 * @returns {string|*} - The value or fallback
 */
export const getEnv = (key, fallback = '') => {
  // Client-side (Vite prefixes env vars with VITE_)
  if (typeof import.meta !== 'undefined' && import.meta.env) {
    return import.meta.env[key] || fallback;
  }
  return fallback;
};

/**
 * Get site URL from environment or infer from window location
 * @returns {string} The site URL
 */
export const getSiteUrl = () => {
  const envUrl = getEnv('VITE_SITE_URL');
  if (envUrl) return envUrl;
  
  // Fallback to window location in browser
  if (typeof window !== 'undefined') {
    const { protocol, host } = window.location;
    return `${protocol}//${host}`;
  }
  
  return 'https://slyai.com'; // Default fallback
};

/**
 * Check if we're in a production environment
 * @returns {boolean}
 */
export const isProduction = () => {
  return getEnv('NODE_ENV') === 'production' || 
         import.meta.env.PROD === true;
};

/**
 * Save user data to local storage
 * @param {Object} data - User data to save
 */
export const saveUserData = (data) => {
  try {
    localStorage.setItem('sly_user_data', JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('Failed to save user data:', error);
    return false;
  }
};

/**
 * Get user data from local storage
 * @returns {Object|null} User data or null if not found
 */
export const getUserData = () => {
  try {
    const data = localStorage.getItem('sly_user_data');
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Failed to get user data:', error);
    return null;
  }
};