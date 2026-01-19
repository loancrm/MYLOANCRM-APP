import { createSlice } from '@reduxjs/toolkit';

const snackbarSlice = createSlice({
  name: 'snackbar',
  initialState: {
    visible: false,
    message: '',
    type: 'default', // success, error, info, warning
  },
  reducers: {
    showSnackbar: (state, action) => {
      

      state.visible = true;
      state.message = action.payload.message;
      state.type = action.payload.type || 'default';
    },
    hideSnackbar: (state) => {
      state.visible = false;
      state.message = '';
      state.type = 'default';
    },
  },
});

export const { showSnackbar, hideSnackbar } = snackbarSlice.actions;

export default snackbarSlice.reducer;
