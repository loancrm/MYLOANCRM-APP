import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import * as api from './api'

interface ILogins {
     leadData:any,
    leadDataLoading:boolean,
    leadDataError:any,
    
    banksData:any,
    banksDataLoading:boolean,
    banksDataError:any,

    saveLogins:any,
    saveLoginsLoading:boolean,
    saveLoginsError:any,

    loanLeadData:any,
    loanLeadDataLoading:boolean,
    loanLeadDataError:any,

    approvedLogins:any,
    approvedLoginsLoading:boolean,
    approvedLoginsError:any
}

const initialState:ILogins = {
    leadData:null,
    leadDataLoading:false,
    leadDataError:null,
    
    banksData:null,
    banksDataLoading:false,
    banksDataError:null,

    saveLogins:null,
    saveLoginsLoading:false,
    saveLoginsError:null,

    loanLeadData:null,
    loanLeadDataLoading:false,
    loanLeadDataError:null,

    approvedLogins:null,
    approvedLoginsLoading:false,
    approvedLoginsError:null
}

export const getAllBanks = createAsyncThunk('login/banks', async (_, { rejectWithValue }) => {
    try {

    
        const response = await api.getAllBanks()

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})


export const getLeadData = createAsyncThunk('login/leads', async (id:any, { rejectWithValue }) => {
    try {

    
        const response = await api.getLeadData(id)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const getLoanLeadData = createAsyncThunk('login/loan/leads', async (id:any, { rejectWithValue }) => {
    try {

    
        const response = await api.getLoanLeadData(id)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const postLogins = createAsyncThunk('login/post', async (data:any, { rejectWithValue }) => {
    try {

    
        const response = await api.saveLogins(data)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})


export const getApprovedLogins = createAsyncThunk('login/getApprovedLogins', async (id:any, { rejectWithValue }) => {
    try {

    
        const response = await api.getApprovedLogins(id)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const getLoanLeads = createAsyncThunk('login/getLoanLeads', async (id:any, { rejectWithValue }) => {
    try {

    
        const response = await api.getLoanLeads(id)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

const loginsSlice = createSlice({
    name:'logins',
    initialState,
    reducers:{
       clearLogin:(state:any) => {
        state.saveLogins = null
        state.saveLoginsError = null
        
       }
    },
    extraReducers:(builder) => {
        builder
        .addCase(getAllBanks.pending, (state) => {
                        state.banksDataLoading = true;
                        state.banksDataError = null;
                    })
                    .addCase(getAllBanks.fulfilled, (state, action) => {
                        state.banksDataLoading = false;
                        state.banksDataError = null;
                        state.banksData = action.payload
                    })
                    .addCase(getAllBanks.rejected, (state, action: any) => {
                        state.banksDataLoading = false;
                        state.banksDataError = action.payload
                    })

             .addCase(getLeadData.pending, (state) => {
                        state.leadDataLoading = true;
                        state.leadDataError = null;
                    })
                    .addCase(getLeadData.fulfilled, (state, action) => {
                        state.leadDataLoading = false;
                        state.leadDataError = null;
                        state.leadData = action.payload
                    })
                    .addCase(getLeadData.rejected, (state, action: any) => {
                        state.leadDataLoading = false;
                        state.leadDataError = action.payload
                    })


                     .addCase(getLoanLeadData.pending, (state) => {
                        state.leadDataLoading = true;
                        state.leadDataError = null;
                    })
                    .addCase(getLoanLeadData.fulfilled, (state, action) => {
                        state.leadDataLoading = false;
                        state.leadDataError = null;
                        state.leadData = action.payload
                    })
                    .addCase(getLoanLeadData.rejected, (state, action: any) => {
                        state.leadDataLoading = false;
                        state.leadDataError = action.payload
                    })
                    
                    .addCase(postLogins.pending, (state) => {
                        state.saveLoginsLoading = true;
                        state.saveLoginsError = null;
                    })
                    .addCase(postLogins.fulfilled, (state, action) => {
                        state.saveLoginsLoading = false;
                        state.saveLoginsError = null;
                        state.saveLogins = {result:true}
                    })
                    .addCase(postLogins.rejected, (state, action: any) => {
                        state.saveLoginsLoading = false;
                        state.saveLoginsError = action.payload
                    })


                      .addCase(getApprovedLogins.pending, (state) => {
                        state.approvedLoginsLoading = true;
                        state.approvedLoginsError = null;
                    })
                    .addCase(getApprovedLogins.fulfilled, (state, action) => {
                        state.approvedLoginsLoading = false;
                        state.approvedLoginsError = null;
                        state.approvedLogins = action.payload
                    })
                    .addCase(getApprovedLogins.rejected, (state, action: any) => {
                        state.approvedLoginsLoading = false;
                        state.approvedLoginsError = action.payload
                    })

                     .addCase(getLoanLeads.pending, (state) => {
                        state.loanLeadDataLoading = true;
                        state.loanLeadDataError = null;
                    })
                    .addCase(getLoanLeads.fulfilled, (state, action) => {
                        state.loanLeadDataLoading = false;
                        state.loanLeadDataError = null;
                        state.loanLeadData = action.payload
                    })
                    .addCase(getLoanLeads.rejected, (state, action: any) => {
                        state.loanLeadDataLoading = false;
                        state.loanLeadDataError = action.payload
                    })
                    
                    
    }

})


export const {clearLogin} = loginsSlice.actions

export default loginsSlice.reducer