
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import * as api from './api'

interface Ifip {
    count:any,
    countLoading:boolean,
    countError:any,

    data:any,
    dataLoading:boolean,
    dataError:any,

    fipData:any,
    fipDataLoading:boolean,
    fipDataError:any,
       update:any,
    updateLoading:boolean,
    updateError:any
}

const initialState:Ifip = {
        count:null,
    countLoading:false,
    countError:null,

    data:null,
    dataLoading:false,
    dataError:null,
        fipData:null,
    fipDataLoading:false,
    fipDataError:null,
    update:null,
    updateLoading:false,
    updateError:null
}

export const getFipCount = createAsyncThunk('fip/counts', async (filters:any, { rejectWithValue }) => {
    try {

    
        const response = await api.getFipCounts(filters)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const getPFipCount = createAsyncThunk('fip/pcounts', async (filters:any, { rejectWithValue }) => {
    try {

    
        const response = await api.getPFipCounts(filters)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})


export const getFipData = createAsyncThunk('fip/data', async (filters:any, { rejectWithValue }) => {
    try {
        console.log('fipapi');
        
    
        const response = await api.getFipData(filters)
        console.log('fipresponse',response);
        
        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const getPFipData = createAsyncThunk('fip/pdata', async (filters:any, { rejectWithValue }) => {
    try {
        console.log('fipapi');
        
    
        const response = await api.getFipPData(filters)
        console.log('fipresponse',response);
        
        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})


export const getFipbyId = createAsyncThunk('fip/data/:id', async (id:any, { rejectWithValue }) => {
    try {

    
        const response = await api.getFipDataById(id)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})


export const updateplFIPDetails = createAsyncThunk('fip/data/update', async (data:any, { rejectWithValue }) => {
    try {

    
        const response = await api.updateplFIPDetails(data?.id,data?.data)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

const fipSlice = createSlice({
    name:'fip',
    initialState,
    reducers:{
     clearUpdate:(state:any) => {
        state.update = null
        state.error = null;
        state.fipData = null
        state.leadData = null
        state.loanLeadData = null
     }
    },
     extraReducers:(builder) => {
            builder
            .addCase(getFipCount.pending, (state) => {
                            state.countLoading = true;
                            state.countError = null;
                        })
                        .addCase(getFipCount.fulfilled, (state, action) => {
                            state.countLoading = false;
                            state.countError = null;
                            state.count = action.payload
                        })
                        .addCase(getFipCount.rejected, (state, action: any) => {
                            state.countLoading = false;
                            state.countError = action.payload
                        })


                        .addCase(getFipData.pending, (state) => {
                            state.dataLoading = true;
                            state.dataError = null;
                        })
                        .addCase(getFipData.fulfilled, (state, action) => {
                            state.dataLoading = false;
                            state.dataError = null;
                            state.data = action.payload
                        })
                        .addCase(getFipData.rejected, (state, action: any) => {
                            state.dataLoading = false;
                            state.dataError = action.payload
                        })

                            .addCase(getPFipCount.pending, (state) => {
                            state.countLoading = true;
                            state.countError = null;
                        })
                        .addCase(getPFipCount.fulfilled, (state, action) => {
                            state.countLoading = false;
                            state.countError = null;
                            state.count = action.payload
                        })
                        .addCase(getPFipCount.rejected, (state, action: any) => {
                            state.countLoading = false;
                            state.countError = action.payload
                        })


                        .addCase(getPFipData.pending, (state) => {
                            state.dataLoading = true;
                            state.dataError = null;
                        })
                        .addCase(getPFipData.fulfilled, (state, action) => {
                            state.dataLoading = false;
                            state.dataError = null;
                            state.data = action.payload
                        })
                        .addCase(getPFipData.rejected, (state, action: any) => {
                            state.dataLoading = false;
                            state.dataError = action.payload
                        })

                         .addCase(getFipbyId.pending, (state) => {
                            state.fipDataLoading = true;
                            state.fipDataError = null;
                        })
                        .addCase(getFipbyId.fulfilled, (state, action) => {
                            state.fipDataLoading = false;
                            state.fipDataError = null;
                            state.fipData = action.payload
                        })
                        .addCase(getFipbyId.rejected, (state, action: any) => {
                            state.fipDataLoading = false;
                            state.fipDataError = action.payload
                        })

                        .addCase(updateplFIPDetails.pending, (state) => {
                            state.updateLoading = true;
                            state.updateError = null;
                        })
                        .addCase(updateplFIPDetails.fulfilled, (state, action) => {
                            state.updateLoading = false;
                            state.updateError = null;
                            state.update = action.payload
                        })
                        .addCase(updateplFIPDetails.rejected, (state, action: any) => {
                            state.updateLoading = false;
                            state.updateError = action.payload
                        })

                    }
})

export const {clearUpdate} = fipSlice.actions
export default fipSlice.reducer