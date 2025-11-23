/**
 * Toggle this to enable/disable mock data for UI testing
 * Set to true to test UI without backend
 * Set to false when backend is ready
 */
export const USE_MOCK_DATA = true;

/**
 * Mock user for testing
 * Change role to test different user types:
 * - 'admin' to test admin dashboard
 * - 'teacher' to test teacher schedule
 */
export const MOCK_USER_ROLE: 'admin' | 'teacher' = 'teacher';
