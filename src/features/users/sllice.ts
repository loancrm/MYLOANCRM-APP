import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import * as api from './api';

import { IUsersSlice } from "../../interfaces/users";
const initialState: IUsersSlice = {
    userRoles: null,
    userRolesLoading: false,
    userRolesError: null,
    create:null,
    createLoading:false,
    createError:null,
     users: [],
  from: 0,
  loading: false,
  error: null,
  hasMore: true,
  userById:null,
  userByIdLoading:false,
  userByIdError:null,
  updateUser:null,
  updateUserLoading:false,
  updateUSerError:null,
  updateStatus:null,
  updateStatusLoading:false,
  updateStatusError:null,
  userCount:null,
  userCountLoading:false,
  userCountError:null,
  accountData:null,
  accountDataLoading:false,
  accountDataError:null
}
export const getUserRoles = createAsyncThunk('users/roles', async (_, { rejectWithValue }) => {
    try {
        const response = await api.getUserRoles()

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const createUsers = createAsyncThunk('users/create',async (data:any,{rejectWithValue}) => {
    try {
        const response = await api.createUser(data)
        return response
    }
     catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

let PAGE_SIZE = 10;

export const fetchUsers = createAsyncThunk('users/fetch',async (filters:any,{rejectWithValue}) => {
    try {
        const response = await api.fetchUsers(filters)
        return response
    }
     catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const fetchUsersCount = createAsyncThunk('users/fetch/count',async (filters:any,{rejectWithValue}) => {
    try {
        const response = await api.fetchUsersCount(filters)
        return response
    }
     catch (error: any) {
        return rejectWithValue(error?.message)
    }
})


export const getUserById = createAsyncThunk('users/fetchuser/:id',async (id:any,{rejectWithValue}) => {
    try {
        const response = await api.getUserById(id)
        return response
    }
     catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const postUpdateAnUser = createAsyncThunk('users/update/:id',async (data:any,{rejectWithValue}) => {
    try {
        const response = await api.updateAnUser(data?.id,data?.data)
        return response
    }
     catch (error: any) {
        return rejectWithValue(error?.message)
    }
})


export const updateUserStatus = createAsyncThunk('users/update/status',async (data:any,{rejectWithValue}) => {
    try {
        const response = await api.updateAnUserStatus(data?.id,data?.data)
        return response
    }
     catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const fetchAccountData = createAsyncThunk('users/account',async (id:any,{rejectWithValue}) => {
    try {
        const response = await api.getAccountData(id)
        return response
    }
     catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

const usersSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        clearCreate:(state:any) => {
            state.create = null;
        } 
    }, 
    extraReducers: (builder) => {
        builder
            .addCase(getUserRoles.pending, (state) => {
                state.userRolesLoading = true;
                state.userRolesError = null;
            })
            .addCase(getUserRoles.fulfilled, (state, action) => {
                state.userRolesLoading = false;
                state.userRolesError = null;
                state.userRoles = action.payload
            })
            .addCase(getUserRoles.rejected, (state, action: any) => {
                state.userRolesLoading = false;
                state.userRolesError = action.payload
            })
             .addCase(createUsers.pending, (state) => {
                state.createLoading = true;
                state.createError = null;
            })
            .addCase(createUsers.fulfilled, (state, action) => {
                state.createLoading = false;
                state.createError = null;
                state.create = {result:true}
            })
            .addCase(createUsers.rejected, (state, action: any) => {
                state.createLoading = false;
                state.createError = action.payload
            })
            builder.addCase(fetchUsers.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.users = []
    });
    builder.addCase(fetchUsers.fulfilled, (state, action: PayloadAction<any[]>) => {
      state.loading = false;
      state.users = action.payload
        
    });
    builder.addCase(fetchUsers.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Error fetching users';
    })

    .addCase(getUserById.pending, (state) => {
                state.userByIdLoading = true;
                state.userByIdError = null;
            })
            .addCase(getUserById.fulfilled, (state, action) => {
                state.userByIdLoading = false;
                state.userByIdError = null;
                state.userById = action.payload
            })
            .addCase(getUserById.rejected, (state, action: any) => {
                state.userByIdLoading = false;
                state.userByIdError = action.payload
            })


             .addCase(postUpdateAnUser.pending, (state) => {
                state.updateUserLoading = true;
                state.updateUSerError = null;
            })
            .addCase(postUpdateAnUser.fulfilled, (state, action) => {
                state.updateUserLoading = false;
                state.updateUSerError = null;
                state.updateUser = action.payload
            })
            .addCase(postUpdateAnUser.rejected, (state, action: any) => {
                state.updateUserLoading = false;
                state.updateUSerError = action.payload
            })

             .addCase(fetchUsersCount.pending, (state) => {
                state.userCountLoading = true;
                state.userCountError = null;
            })
            .addCase(fetchUsersCount.fulfilled, (state, action) => {
                state.userCountLoading = false;
                state.userCountError = null;
                state.userCount = action.payload
            })
            .addCase(fetchUsersCount.rejected, (state, action: any) => {
                state.userCountLoading = false;
                state.userCountError = action.payload
            })

             .addCase(fetchAccountData.pending, (state) => {
                state.accountDataLoading = true;
                state.accountDataError = null;
            })
            .addCase(fetchAccountData.fulfilled, (state, action) => {
                state.accountDataLoading = false;
                state.accountDataError = null;
                state.accountData = action.payload
            })
            .addCase(fetchAccountData.rejected, (state, action: any) => {
                state.accountDataLoading = false;
                state.accountDataError = action.payload
            })

    }
})

export const {clearCreate} = usersSlice.actions

export default usersSlice.reducer