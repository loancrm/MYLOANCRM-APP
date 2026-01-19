import { apiCall } from '@/src/lib/axiosBlock';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { ICallBack } from '../../interfaces/callback';
import * as api from './api';


const initialState:ICallBack = {

     createCallback:null,
    createCallbackLoading:false,
    createCallBackError:null,
    callbacks:null,
    callbackloading:false,
    callbackError:null,
     addCallBackArchive:null,
    addCallBAckToArchiveLoading:false,
    addCallBackToArchiveError:null,
     addCallBackAsLead:null,
    addCallBackAsLeadLoading:false,
    addCallBackAsLeadError:null,
    deleteAnCallback:null,
    deleteAnCallbackLoading:false,
    deleteAnCallBackError:null,
     updateAnCallBack:null,
    updateAnCallBackLoading:false,
    updateAnCallBackError:null,
    CallBackDetails:null,
    CallBackDetailsLoading:false,
    CallBackDetailsError:null,
        callBackTypeCount:null,
    callBackTypeCountLoading:false,
    callBackTypeCountError:null,
    leadFromCallBack:null,
    leadFromCallBackLoading:false,
    leadFromCallBackError:null,
    LoanLeadFromCallback:null,
    LoanLeadFromCallbackLoading:false,
    LoanLeadFromCallbackError:null

}


export const PostcreateCallBack = createAsyncThunk('callback/create', async (data:any, { rejectWithValue }) => {
    try {
      
        
        const response = await api.createAnCallBack(data)

        return response
    }
    catch (error: any) {
 
        
        console.log(error);
        
        return rejectWithValue(error?.message)
    }
})

export const PostUpdateCallBack = createAsyncThunk('callback/update', async (data:any, { rejectWithValue }) => {
    try {
        const response = await api.updateAnCallBack(data?.id,data?.data)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})


export const fetchCallbacks = createAsyncThunk('callback/fetch', async (filters:any, { rejectWithValue }) => {
    try {
        const response = await api.getCallBackFilters(filters)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const fetchCallbacksFilterCount = createAsyncThunk('callback/fetch/count', async (filters:any, { rejectWithValue }) => {
    try {
        const response = await api.getCallBackFiltersCount(filters)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const fetchCallback = createAsyncThunk('callback/:id', async (id:any, { rejectWithValue }) => {
    try {
        const response = await api.fetchACallBAck(id)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})


export const addCallBackToArchive = createAsyncThunk('callback/archive', async (data:any, { rejectWithValue }) => {
    try {
        const response = await api.AddAnCallBackToArchive(data?.id,data?.status)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const addCallBackToLead = createAsyncThunk('callback/lead', async (data:any, { rejectWithValue }) => {
    try {
        const response = await api.AddAnCallBackToLead(data)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const deleteAnCallBack = createAsyncThunk('callback/delete', async (id:any, { rejectWithValue }) => {
    try {
        const response = await api.deleteAnCallBack(id)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})


export const createLeadFromCallback = createAsyncThunk("callback/tolead",async (reqData:any,{rejectWithValue}) => {
 const token = await AsyncStorage.getItem('token')
    const { data, error } = await apiCall('/leads/callbacktolead',
      'POST',
      JSON.stringify(reqData),
       {
                headers: {
                    "Content-Type": "application/json",
                     "Authorization":`Bearer ${token}`
                },
            }
    )


    if (error) {
  
      
      return rejectWithValue(error);
    }
  
    
    return data

})

export const createLoanLeadFromCallback = createAsyncThunk("callback/toLoanLeadlead",async (reqData:any,{rejectWithValue}) => {
 const token = await AsyncStorage.getItem('token')
    const { data, error } = await apiCall('/loanleads/callbacktoloanlead',
      'POST',
      JSON.stringify(reqData),
       {
                headers: {
                    "Content-Type": "application/json",
                     "Authorization":`Bearer ${token}`
                },
            }
    )


    if (error) {
      
      
      return rejectWithValue(error);
    }

    
    return data

})


const callbackSlice = createSlice({
    name:'callBack',
    initialState,
    reducers:{
        clearCallbackCreate:(state:any) => {
            state.createCallback = null
            state.updateAnCallBack = null
            state.CallBackDetails = null
        },
        clearleadFromCallBack:(state:any) => {
            state.leadFromCallBack = null
            state.leadFromCallBackLoading = false
            state.leadFromCallBackError = null
        },
        clearUpdateCallBack:(state:any) => {
            state.updateAnCallBack = null
            state.updateAnCallBackLoading = false
            state.updateAnCallBackError = null
        },
        clearaddCallBackArchive:(state:any) => {
            state.addCallBackArchive = null
            state.addCallBAckToArchiveLoading = false
            state.addCallBackToArchiveError = null
        },
        clearLoanLeadFromCallback:(state:any) => {
            state.LoanLeadFromCallback = null;
            state.LoanLeadFromCallbackLoading = false;
            state.LoanLeadFromCallbackError = null;
        }
    }, 
    extraReducers:(builder) => {
        builder
                    .addCase(PostcreateCallBack.pending, (state) => {
                        state.createCallbackLoading = true;
                        state.createCallBackError = null;
                    })
                    .addCase(PostcreateCallBack.fulfilled, (state, action) => {
                        state.createCallbackLoading = false;
                        state.createCallBackError = null;
                        state.createCallback = {result:true}
                    })
                    .addCase(PostcreateCallBack.rejected, (state, action: any) => {
                        state.createCallbackLoading = false;
                        state.createCallBackError = action.payload
                    })

                      .addCase(fetchCallbacks.pending, (state) => {
                        state.callbackloading = true;
                        state.callbackError = null;
                        state.callbacks = []
                    })
                    .addCase(fetchCallbacks.fulfilled, (state, action) => {
                        state.callbackloading = false;
                        state.callbackError = null;
                        state.callbacks = action.payload
                    })
                    .addCase(fetchCallbacks.rejected, (state, action: any) => {
                        state.callbackloading = false;
                        state.callbackError = action.payload
                    })

                      .addCase(addCallBackToArchive.pending, (state) => {
                        state.addCallBAckToArchiveLoading = true;
                        state.addCallBackToArchiveError = null;
                    })
                    .addCase(addCallBackToArchive.fulfilled, (state, action) => {
                        state.addCallBAckToArchiveLoading = false;
                        state.addCallBackToArchiveError = null;
                        state.addCallBackArchive = action.payload
                    })
                    .addCase(addCallBackToArchive.rejected, (state, action: any) => {
                        state.addCallBAckToArchiveLoading = false;
                        state.addCallBackToArchiveError = action.payload
                    })

                      .addCase(addCallBackToLead.pending, (state) => {
                        state.addCallBackAsLeadLoading = true;
                        state.addCallBackAsLeadError = null;
                    })
                    .addCase(addCallBackToLead.fulfilled, (state, action) => {
                        state.addCallBackAsLeadLoading = false;
                        state.addCallBackAsLeadError = null;
                        state.addCallBackAsLead = action.payload
                    })
                    .addCase(addCallBackToLead.rejected, (state, action: any) => {
                        state.addCallBAckToArchiveLoading = false;
                        state.addCallBackAsLeadError = action.payload
                    })

                    .addCase(deleteAnCallBack.pending, (state) => {
                        state.deleteAnCallbackLoading = true;
                        state.deleteAnCallBackError = null;
                    })
                    .addCase(deleteAnCallBack.fulfilled, (state, action) => {
                        state.deleteAnCallbackLoading = false;
                        state.deleteAnCallBackError = null;
                        state.deleteAnCallback = action.payload
                    })
                    .addCase(deleteAnCallBack.rejected, (state, action: any) => {
                        state.deleteAnCallbackLoading = false;
                        state.deleteAnCallBackError = action.payload
                    })

                     .addCase(PostUpdateCallBack.pending, (state) => {
                        state.updateAnCallBackLoading = true;
                        state.updateAnCallBackError = null;
                    })
                    .addCase(PostUpdateCallBack.fulfilled, (state, action) => {
                        state.updateAnCallBackLoading = false;
                        state.updateAnCallBackError = null;
                        state.updateAnCallBack =  {result:true}
                    })
                    .addCase(PostUpdateCallBack.rejected, (state, action: any) => {
                        state.updateAnCallBackLoading = false;
                        state.updateAnCallBackError = action.payload
                    })

                      .addCase(fetchCallback.pending, (state) => {
                        state.CallBackDetailsLoading = true;
                        state.CallBackDetailsError = null;
                    })
                    .addCase(fetchCallback.fulfilled, (state, action) => {
                        state.CallBackDetailsLoading = false;
                        state.CallBackDetailsError = null;
                        state.CallBackDetails = action.payload
                    })
                    .addCase(fetchCallback.rejected, (state, action: any) => {
                        state.CallBackDetailsLoading = false;
                        state.CallBackDetailsError = action.payload
                    })

                    .addCase(fetchCallbacksFilterCount.pending, (state) => {
                        state.callBackTypeCountLoading = true;
                        state.callBackTypeCountError = null;
                    })
                    .addCase(fetchCallbacksFilterCount.fulfilled, (state, action) => {
                        state.callBackTypeCountLoading = false;
                        state.callBackTypeCountError = null;
                        state.callBackTypeCount = action.payload
                    })
                    .addCase(fetchCallbacksFilterCount.rejected, (state, action: any) => {
                        state.callBackTypeCountLoading = false;
                        state.callBackTypeCountError = action.payload
                    })

                    .addCase(createLeadFromCallback.pending, (state) => {
                        state.leadFromCallBackLoading = true;
                        state.leadFromCallBackError = null;
                    })
                    .addCase(createLeadFromCallback.fulfilled, (state, action) => {
                        state.leadFromCallBackLoading = false;
                        state.leadFromCallBackError = null;
                        state.leadFromCallBack = action.payload
                    })
                    .addCase(createLeadFromCallback.rejected, (state, action: any) => {
                        state.leadFromCallBackLoading = false;
                        state.leadFromCallBackError = action.payload
                    })

                    .addCase(createLoanLeadFromCallback.pending, (state) => {
                        state.LoanLeadFromCallbackLoading = true;
                        state.LoanLeadFromCallbackError = null;
                    })
                    .addCase(createLoanLeadFromCallback.fulfilled, (state, action) => {
                        state.LoanLeadFromCallbackLoading = false;
                        state.LoanLeadFromCallbackError = null;
                        state.LoanLeadFromCallback = action.payload
                    })
                    .addCase(createLoanLeadFromCallback.rejected, (state, action: any) => {
                        state.LoanLeadFromCallbackLoading = false;
                        state.LoanLeadFromCallbackError = action.payload
                    })
    }

})

export const {clearCallbackCreate,clearleadFromCallBack,clearUpdateCallBack,clearaddCallBackArchive,clearLoanLeadFromCallback} = callbackSlice.actions
export default callbackSlice.reducer