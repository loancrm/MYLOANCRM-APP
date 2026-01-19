import axios from 'axios';

// Flag to ensure toast is shown only once
let hasShownSessionExpiredToast = false;

// Function to reset the flag (can be called after successful login)
export const resetSessionExpiredFlag = () => {
  hasShownSessionExpiredToast = false;
};

// Lazy store getter to avoid circular dependency
let storeInstance: any = null;
let logoutAction: any = null;
let showSnackbarAction: any = null;

const getStore = () => {
  if (!storeInstance) {
    try {
      // Use require for synchronous lazy loading to avoid circular dependency
      const storeModule = require('../store/store');
      const authActionsModule = require('../store/authActions');
      const snackbarSliceModule = require('../features/snackBar/slice');
      
      storeInstance = storeModule.store;
      logoutAction = authActionsModule.logout;
      showSnackbarAction = snackbarSliceModule.showSnackbar;
    } catch (error) {
      console.error('Error loading store in interceptor:', error);
      // Return no-op functions if store can't be loaded
      return { 
        store: { dispatch: () => {} }, 
        logout: () => {}, 
        showSnackbar: () => {} 
      };
    }
  }
  return { store: storeInstance, logout: logoutAction, showSnackbar: showSnackbarAction };
};

export const api = axios.create({
  baseURL:'https://rest.thefintalk.in:5002' 
});

// Response interceptor to handle 401 errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Only show toast once
      if (!hasShownSessionExpiredToast) {
        hasShownSessionExpiredToast = true;
        
        const { store, logout, showSnackbar } = getStore();
        
        // Show session expired toast
        store.dispatch(showSnackbar({
          message: 'Session expired',
          type: 'error'
        }));
        
        // Logout user (clears token and redirects to login)
        store.dispatch(logout());
        
        // Reset flag after 3 seconds to allow showing again if needed
        setTimeout(() => {
          hasShownSessionExpiredToast = false;
        }, 3000);
      } else {
        // If toast already shown, just logout without showing toast again
        const { store, logout } = getStore();
        store.dispatch(logout());
      }
    }
    return Promise.reject(error);
  }
);

export default api;

