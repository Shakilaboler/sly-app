// api/_utils/middleware.js
/**
 * Common middleware for API routes
 */

import { createError } from './response.js';

/**
 * CORS middleware for API routes
 * @param {object} req - Request object
 * @param {object} res - Response object
 * @param {function} next - Next handler function
 */
export const corsMiddleware = (req, res, next) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader(
    'Access-Control-Allow-Methods',
    'GET, POST, OPTIONS, PUT, PATCH, DELETE'
  );
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-Requested-With,content-type,Authorization'
  );

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  next();
};

/**
 * Authentication middleware
 * @param {object} req - Request object
 * @param {object} res - Response object
 * @param {function} next - Next handler function
 */
export const authMiddleware = (req, res, next) => {
  // Extract token from Authorization header
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return createError(res, 401, 'Unauthorized: No token provided');
  }

  const token = authHeader.split(' ')[1];
  
  try {
    // In a real implementation, you would verify the token with JWT or your auth provider
    // Mock implementation for now - just check if token exists
    if (!token) {
      return createError(res, 401, 'Unauthorized: Invalid token');
    }
    
    // Attach user info to request for downstream handlers
    req.user = { id: 'mock-user-id', role: 'user' };
    
    next();
  } catch (error) {
    return createError(res, 401, 'Unauthorized: Invalid token');
  }
};

/**
 * Error handling middleware
 * @param {Error} err - Error object
 * @param {object} req - Request object
 * @param {object} res - Response object
 * @param {function} next - Next handler function
 */
export const errorHandlerMiddleware = (err, req, res, next) => {
  console.error('API Error:', err);

  // Check if response has already been sent
  if (res.headersSent) {
    return next(err);
  }

  // Handle different error types
  if (err.name === 'StripeError') {
    return createError(res, 400, `Payment processing error: ${err.message}`);
  }
  
  // Generic error response
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  
  return createError(res, statusCode, message);
};

/**
 * Rate limiting middleware to prevent abuse
 * Simple implementation - in production use a proper rate limiter
 * @param {object} req - Request object
 * @param {object} res - Response object
 * @param {function} next - Next handler function
 */
export const rateLimit = (req, res, next) => {
  // In a real implementation, you'd use Redis or another store to track requests
  // For now, we'll just implement a simple header-based approach
  
  // Get client IP or a unique identifier
  const clientId = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  
  // Simple in-memory store (would be replaced with Redis in production)
  if (!global.rateLimitStore) {
    global.rateLimitStore = {};
  }
  
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute window
  const maxRequests = 60; // 60 requests per minute
  
  // Initialize or clean up old data
  if (!global.rateLimitStore[clientId]) {
    global.rateLimitStore[clientId] = [];
  }
  
  // Filter requests from the current window
  global.rateLimitStore[clientId] = global.rateLimitStore[clientId].filter(
    timestamp => now - timestamp < windowMs
  );
  
  // Check if rate limit exceeded
  if (global.rateLimitStore[clientId].length >= maxRequests) {
    return createError(res, 429, 'Too many requests, please try again later.');
  }
  
  // Add current request timestamp
  global.rateLimitStore[clientId].push(now);
  
  // Set rate limit headers
  res.setHeader('X-RateLimit-Limit', maxRequests);
  res.setHeader('X-RateLimit-Remaining', Math.max(0, maxRequests - global.rateLimitStore[clientId].length));
  res.setHeader('X-RateLimit-Reset', Math.ceil((now + windowMs) / 1000));
  
  next();
};