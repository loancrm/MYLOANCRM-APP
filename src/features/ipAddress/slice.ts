import { IIpaddress } from '@/src/interfaces/ipaddress';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as api from './api';

const initialState:IIpaddress = {
       create:null,
    createLoading:false,
    createError:null,
    update:null,
    updateLoading:false,
    updateError:null,
    ipaddressList:null,
    ipaddressListLoading:false,
    ipaddressListError:null,
    ipaddress:null,
    ipaddressLoading:false,
    ipaddressError:null,
    ipaddressListCount:null,
    ipaddressListLoadingCount:false,
    ipaddressListErrorCount:null
}

export const createIpAddress = createAsyncThunk('ipAddress/create', async (data:any, { rejectWithValue }) => {
    try {
  
        
        
        const response = await api.postIpAddress(data)

        return response
    }
    catch (error: any) {
        console.log('callbackerror');
        
        console.log(error);
        
        return rejectWithValue(error?.message)
    }
})

export const updateIpAddress = createAsyncThunk('ipAddress/update', async (data:any, { rejectWithValue }) => {
    try {
   
        
        
        const response = await api.updateIpAddress(data?.id, data?.data)

        return response
    }
    catch (error: any) {
        console.log('callbackerror');
        
        console.log(error);
        
        return rejectWithValue(error?.message)
    }
})

export const fetchIpAddress = createAsyncThunk('ipAddress/fetch', async (filters:any, { rejectWithValue }) => {
    try {
        
        
        const response = await api.getIpAddress(filters)

        return response
    }
    catch (error: any) {
        console.log('callbackerror');
        
        console.log(error);
        
        return rejectWithValue(error?.message)
    }
})

export const fetchIpAddressCount = createAsyncThunk('ipAddress/fetch/count', async (filters:any, { rejectWithValue }) => {
    try {
        
        
        const response = await api.getIpAddressCount(filters)

        return response
    }
    catch (error: any) {
        console.log('callbackerror');
        
        console.log(error);
        
        return rejectWithValue(error?.message)
    }
})

export const fetchIpAddressById = createAsyncThunk('ipAddress/fetch/id', async (id:any, { rejectWithValue }) => {
    try {
        
        
        const response = await api.getIpAddressbyId(id)
        
        

        return response
    }
    catch (error: any) {
        console.log('callbackerror');
        
        console.log(error);
        
        return rejectWithValue(error?.message)
    }
})


const ipAddressSlice = createSlice({
    name:'ipAddress',
    initialState,
    reducers:{
        clearIpAddress:(state:any) => {
            state.create = null
            state.update = null
            state.ipAddress = null
        }

    },
    extraReducers:(builder) => {
            builder
                        .addCase(createIpAddress.pending, (state) => {
                            state.createLoading = true;
                            state.createError = null;
                        })
                        .addCase(createIpAddress.fulfilled, (state, action) => {
                            state.createLoading = false;
                            state.createError = null;
                            state.create = {result:true}
                        })
                        .addCase(createIpAddress.rejected, (state, action: any) => {
                            state.createLoading = false;
                            state.createError = action.payload
                        }) 

                        .addCase(updateIpAddress.pending, (state) => {
                            state.updateLoading = true;
                            state.updateError = null;
                        })
                        .addCase(updateIpAddress.fulfilled, (state, action) => {
                            state.updateLoading = false;
                            state.updateError = null;
                            state.update = {result:true}
                        })
                        .addCase(updateIpAddress.rejected, (state, action: any) => {
                            state.updateLoading = false;
                            state.updateError = action.payload
                        }) 


                         .addCase(fetchIpAddress.pending, (state) => {
                            state.ipaddressListLoading = true;
                            state.ipaddressListError = null;
                        })
                        .addCase(fetchIpAddress.fulfilled, (state, action) => {
                            state.ipaddressListLoading = false;
                            state.ipaddressListError = null;
                            state.ipaddressList = action.payload
                        })
                        .addCase(fetchIpAddress.rejected, (state, action: any) => {
                            state.ipaddressListLoading = false;
                            state.ipaddressListError = action.payload
                        }) 

                        .addCase(fetchIpAddressCount.pending, (state) => {
                            state.ipaddressListLoadingCount = true;
                            state.ipaddressListErrorCount = null;
                        })
                        .addCase(fetchIpAddressCount.fulfilled, (state, action) => {
                            state.ipaddressListLoadingCount = false;
                            state.ipaddressListErrorCount = null;
                            state.ipaddressListCount = action.payload
                        })
                        .addCase(fetchIpAddressCount.rejected, (state, action: any) => {
                            state.ipaddressListLoadingCount = false;
                            state.ipaddressListErrorCount = action.payload
                        }) 

                          .addCase(fetchIpAddressById.pending, (state) => {
                            state.ipaddressLoading = true;
                            state.ipaddressError = null;
                        })
                        .addCase(fetchIpAddressById.fulfilled, (state, action) => {
                            state.ipaddressLoading = false;
                            state.ipaddressError = null;
                            state.ipaddress = action.payload
                        })
                        .addCase(fetchIpAddressById.rejected, (state, action: any) => {
                            state.ipaddressLoading = false;
                            state.ipaddressError = action.payload
                        }) 
                    
                    }
})


export const {clearIpAddress} = ipAddressSlice.actions

export default ipAddressSlice.reducer