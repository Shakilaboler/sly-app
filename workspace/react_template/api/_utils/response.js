// api/_utils/response.js
/**
 * Utility functions for API response handling
 */

/**
 * Send a JSON response with proper headers
 * @param {object} res - Response object
 * @param {object} data - Data to send
 * @param {number} status - HTTP status code (default: 200)
 */
export const json = (res, data, status = 200) => {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
};

/**
 * Create an error response
 * @param {object} res - Response object
 * @param {number} status - HTTP status code
 * @param {string} message - Error message
 * @param {object} details - Optional error details
 */
export const createError = (res, status, message, details = {}) => {
  return json(
    res,
    {
      error: true,
      message,
      ...details,
    },
    status
  );
};

/**
 * Parse request body as JSON
 * @param {object} req - Request object
 * @returns {Promise<object>} - Parsed body
 */
export const parseJsonBody = (req) => {
  return new Promise((resolve, reject) => {
    let data = '';
    
    req.on('data', (chunk) => {
      data += chunk;
    });
    
    req.on('end', () => {
      try {
        const body = data ? JSON.parse(data) : {};
        resolve(body);
      } catch (error) {
        reject(new Error('Invalid JSON'));
      }
    });
    
    req.on('error', reject);
  });
};

/**
 * Validate required fields in request body
 * @param {object} body - Request body
 * @param {string[]} requiredFields - Array of required field names
 * @returns {string|null} - Error message or null if valid
 */
export const validateRequiredFields = (body, requiredFields) => {
  for (const field of requiredFields) {
    if (!body[field]) {
      return `Missing required field: ${field}`;
    }
  }
  return null;
};