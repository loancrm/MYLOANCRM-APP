

import { Ibankers } from '@/src/interfaces/bankers';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as api from './api';

const initialState :Ibankers = {
    create:null,
    createLoading:false,
    createError:null,
    update:null,
    updateLoading:false,
    updateError:null,
    bankers:null,
    bankersLoading:false,
    bankersError:null,
    bankersCount:null,
    bankersCountLoading:false,
    bankersCountError:null,
      banker:null,
    bankerLoading:false,
    bankerError:null,

}


export const createBanker = createAsyncThunk('banker/create', async (data:any, { rejectWithValue }) => {
    try {
        const response = await api.createAnBankerApi(data)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const updateBanker = createAsyncThunk('banker/update', async (data:any, { rejectWithValue }) => {
    try {
        const response = await api.updateAnBankerApi(data?.id, data?.data)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const fetchBanker = createAsyncThunk('bankers/get', async (filters:any, { rejectWithValue }) => {
    try {
        const response = await api.getBankersApi(filters)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const fetchBankerCount = createAsyncThunk('bankers/get/count', async (filters:any, { rejectWithValue }) => {
    try {
        const response = await api.getBankersCountApi(filters)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const fetchBankerById = createAsyncThunk('bankers/id', async (id:any, { rejectWithValue }) => {
    try {
        const response = await api.getBankerById(id)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})



const bankersSlice = createSlice({
    name:'bankers',
    initialState,
    reducers:{
        clearBankersState:(state:any) => {
            state.create = null
            state.createLoading = false
            state.createError = null
            state.update = null
            state.banker = null
        }
    },
    extraReducers:(builder) => {
        builder
        .addCase(createBanker.pending, (state) => {
                                state.createLoading = true;
                                state.createError = null;
                            })
                            .addCase(createBanker.fulfilled, (state, action) => {
                                state.createLoading = false;
                                state.createError = null;
                                state.create = {result:true}
                            })
                            .addCase(createBanker.rejected, (state, action: any) => {
                                state.createLoading = false;
                                state.createError = action.payload
                            })


                .addCase(updateBanker.pending, (state) => {
                                state.updateLoading = true;
                                state.updateError = null;
                            })
                            .addCase(updateBanker.fulfilled, (state, action) => {
                                state.updateLoading = false;
                                state.updateError = null;
                                state.update = {result:true}
                            })
                            .addCase(updateBanker.rejected, (state, action: any) => {
                                state.updateLoading = false;
                                state.updateError = action.payload
                            })

    
     .addCase(fetchBanker.pending, (state) => {
                                state.bankersLoading = true;
                                state.bankersError = null;
                            })
                            .addCase(fetchBanker.fulfilled, (state, action) => {
                                state.bankersLoading = false;
                                state.bankersError = null;
                                state.bankers = action.payload
                            })
                            .addCase(fetchBanker.rejected, (state, action: any) => {
                                state.bankersLoading = false;
                                state.bankersError = action.payload
                            })


          .addCase(fetchBankerCount.pending, (state) => {
                                state.bankersCountLoading = true;
                                state.bankersCountError = null;
                            })
                            .addCase(fetchBankerCount.fulfilled, (state, action) => {
                                state.bankersCountLoading = false;
                                state.bankersCountError = null;
                                state.bankersCount = action.payload
                            })
                            .addCase(fetchBankerCount.rejected, (state, action: any) => {
                                state.bankersCountLoading = false;
                                state.bankersCountError = action.payload
                            })


                            .addCase(fetchBankerById.pending, (state) => {
                                state.bankerLoading = true;
                                state.bankerError = null;
                            })
                            .addCase(fetchBankerById.fulfilled, (state, action) => {
                                state.bankerLoading = false;
                                state.bankerError = null;
                                state.banker = action.payload
                            })
                            .addCase(fetchBankerById.rejected, (state, action: any) => {
                                state.bankerLoading = false;
                                state.bankerError = action.payload
                            })
    }
})

export const {clearBankersState} = bankersSlice.actions

export default bankersSlice.reducer