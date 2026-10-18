/**
 * Centralized Environment & API Configuration
 * Reads from Vite environment variables (.env) with safe production fallbacks.
 */

// API Base URL (e.g. https://api.rai-tech.com/api/)
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'https://api.rai-tech.com/api/';

// Backend Root URL (e.g. https://api.rai-tech.com)
export const BACKEND_URL =
  import.meta.env.VITE_BACKEND_URL || 'https://api.rai-tech.com';

// Image / Media Base URL (e.g. https://api.rai-tech.com)
export const IMAGE_BASE_URL =
  import.meta.env.VITE_IMAGE_BASE_URL || BACKEND_URL;

/**
 * Transforms an image path or URL from the API into a fully qualified image URL.
 *
 * Supported formats:
 * - Full URLs: 'https://...', 'http://...', 'blob:...', 'data:...' -> returned as-is
 * - Relative paths: '/media/avatar.png', 'media/avatar.png', 'uploads/...' -> prepended with IMAGE_BASE_URL
 * - Null / empty / undefined -> returns provided fallback or null
 *
 * @param {string|null|undefined} path - Image path or URL from backend
 * @param {string|null} fallback - Optional fallback image URL or placeholder
 * @returns {string|null} Full image URL or fallback
 */
export const getImageUrl = (path, fallback = null) => {
  if (!path || typeof path !== 'string' || path.trim() === '') {
    return fallback;
  }

  const trimmed = path.trim();

  // If already absolute or blob/data URI, return directly
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('data:')
  ) {
    return trimmed;
  }

  // Prepend base image URL without double slashes
  const base = IMAGE_BASE_URL.replace(/\/+$/, '');
  const cleanPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${base}${cleanPath}`;
};

/**
 * Builds a full API endpoint URL from relative path if needed outside RTK Query.
 *
 * @param {string} endpoint - API endpoint (e.g. 'auth/login/')
 * @returns {string} Full API URL
 */
export const getApiUrl = (endpoint = '') => {
  const base = API_BASE_URL.replace(/\/+$/, '');
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${base}${cleanEndpoint}`;
};

export default {
  API_BASE_URL,
  BACKEND_URL,
  IMAGE_BASE_URL,
  getImageUrl,
  getApiUrl,
};

