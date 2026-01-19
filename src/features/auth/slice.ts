import { apiCall } from '@/src/lib/axiosBlock';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { iAuth } from '../../interfaces/auth';
import * as api from './api';


const initialState: iAuth = {
  create: null,
  loading: false,
  error: null,
  otpSend: null,
  verifyOtp: null,
  token: null,
  otpLoading: false,
  verifyOtpLoading: false,
  createLoading: false,
  createError: null
}

export const createRegistration = createAsyncThunk('registartion', async (data: any, { rejectWithValue }) => {
  try {
 
    
    const response = await api.createRegistration(data)

    return response
  }
  catch (error: any) {
    return rejectWithValue(error?.message)
  }
})

export const postSendOtp = createAsyncThunk('sendOtp', async (data: any, { rejectWithValue }) => {
  try {
    const response = await api.sendOpt(data)

    return response
  }
  catch (error: any) {
    return rejectWithValue(error?.message)
  }
})

export const PostverifyOtp = createAsyncThunk('verfiyOtp', async (data: any, { rejectWithValue }) => {
  try {
    const response = await api.verifyOtp(data)

    return response
  }
  catch (error: any) {
    return rejectWithValue(error?.message)
  }
})


export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials: { username: string; password: string }, { rejectWithValue }) => {
  
  
    const { data, error } = await apiCall('/user/login',
      'POST',
      credentials,
       {
                headers: {
                    "Content-Type": "application/json",
                },
            } 
    )


    if (error) {
    
      
      return rejectWithValue(error);
    }

    if (data?.accessToken) {
        await AsyncStorage.setItem('token', data?.accessToken);

    }

    
    return data

    }


    
  
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearRegistration: (state) => {
      state.create = null;
    },
    clearOtp: (state) => {
      state.otpSend = null
      state.verifyOtp = null
    },
    clearToken: (state) => {
      state.token = null
    },
    setToken(state, action: PayloadAction<string | null>) {
      state.token = action.payload;
      state.loading = false;
    },
    startLoading(state) {
      state.loading = true;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(createRegistration.pending, (state) => {
        state.createLoading = true;
        state.createError = null;
      })
      .addCase(createRegistration.fulfilled, (state, action) => {
        state.createLoading = false;
        state.createError = null;
        state.create = { result: true } //action.payload
      })
      .addCase(createRegistration.rejected, (state, action: any) => {
        state.createLoading = false;
        state.createError = action.payload
      })
      .addCase(postSendOtp.pending, (state) => {
        state.otpLoading = true;
        state.error = null;
      })
      .addCase(postSendOtp.fulfilled, (state, action) => {
        state.otpLoading = false;
        state.error = null;
        state.otpSend = action.payload
      })
      .addCase(postSendOtp.rejected, (state, action) => {
        state.otpLoading = false;
        state.error = action.payload;
      })
      .addCase(PostverifyOtp.pending, (state) => {
        state.verifyOtpLoading = true;
        state.error = null;
      })
      .addCase(PostverifyOtp.fulfilled, (state, action) => {
        state.verifyOtpLoading = false;
        state.error = null;
        state.verifyOtp = action.payload
      })
      .addCase(PostverifyOtp.rejected, (state, action) => {
        state.verifyOtpLoading = false;
        state.error = action.payload;
      })
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
    
        state.loading = false
        state.token = action.payload?.accessToken

      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
  }
})

export const { clearRegistration, clearOtp, clearToken, setToken, startLoading } = authSlice.actions
export default authSlice.reducer