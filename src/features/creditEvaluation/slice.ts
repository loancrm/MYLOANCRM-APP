import { IcreditEvaluation } from '@/src/interfaces/creditEvaluation';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as api from './api';

const initialState:IcreditEvaluation = {
    creditLeads:null,
    creditLeadsLoading:false,
    creditLeadsError:null,
    creditLeadsLoan:null,
    creditLeadsLoanloading:false,
    creditLeadsLoanError:null,
    creditLeadsCount:null,
    creditLeadsCountLoading:false,
    creditLeadsCountError:null,
    creditLeadsLoanCount:null,
    creditLeadsLoanCountloading:false,
    creditLeadsLoanCountError:null,

    leadData:null,
    leadDataLoading:false,
    leadDataError:null,

    leadDocuments:null,
    leadDocumentsLoading:false,
    leadDocumentsError:null,

    leadDscr:null,
    leadDscrLoading:false,
    leadDscrError:null,

    dsrUpdate:null,
    dsrUpdateLoading:false,
    dsrUpdateError:null,

    loanLeadsData:null,
    loanLeadsDataLoading:false,
    loanLeadsDataError:null



}

export const fetchCreditLeads = createAsyncThunk('credit/fetch', async (filters:any, { rejectWithValue }) => {
    try {    
        const response = await api.getCreditEvaluation(  filters)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const fetchCreditLeadsCount = createAsyncThunk('credit/fetch/count', async (filters:any, { rejectWithValue }) => {
    try {    
        const response = await api.getCreditEvaluationCount(  filters)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})


export const fetchCreditLoanLeads = createAsyncThunk('credit/loan/fetch', async (filters:any, { rejectWithValue }) => {
    try {    
        const response = await api.getCreditEvaluationLoan(  filters)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const fetchCreditLoanLeadsCount = createAsyncThunk('credit/loan/fetch/count', async (filters:any, { rejectWithValue }) => {
    try {    
        const response = await api.getCreditEvaluationLoanCount(  filters)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const fetchLeadData = createAsyncThunk('credit/fetch/lead', async (id:any, { rejectWithValue }) => {
    try {    
        const response = await api.leadDataapi(id)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const fetchLeadDataDocuments = createAsyncThunk('credit/fetch/lead/docs', async (id:any, { rejectWithValue }) => {
    try {    
        const response = await api.leadDataDocumentsapi(id)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const fetchleadDataDscr = createAsyncThunk('credit/fetch/lead/dscr', async (id:any, { rejectWithValue }) => {
    try {    
        const response = await api.leadDataDscrapi(id)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const updateleadDataDscr = createAsyncThunk('credit/fetch/lead/dscr/update', async (data:any, { rejectWithValue }) => {
    try {    
        const response = await api.updateDsrValuesapi(data?.id,data?.data)
 
        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const getLoanLeadsData = createAsyncThunk('credit/fetch/lead/loanLeads', async (id:any, { rejectWithValue }) => {
    try {    
        const response = await api.fetchloanLeadsDataapi(id)
 
        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

const creditEvaluationSlice = createSlice({
    name:'credit',
    initialState,
    reducers:{
        clearDsr:(state:any) => {
            state.dsrUpdateError = null
            state.dsrUpdate = null
        }

    },
    extraReducers:(builder) => {
        builder
        .addCase(fetchCreditLeads.pending,(state) => {
            state.creditLeadsLoading = true;
            state.creditLeadsError = null
        })
        .addCase(fetchCreditLeads.fulfilled,(state,action:any) => {
            state.creditLeadsLoading = false
            state.creditLeadsError = null
            state.creditLeads = action.payload
        })
        .addCase(fetchCreditLeads.rejected,(state,action) => {
            state.creditLeads = null
            state.creditLeadsLoading = false
            state.creditLeadsError = action.payload
        })
 
        .addCase(fetchCreditLeadsCount.pending,(state) => {
            state.creditLeadsCountLoading = true;
            state.creditLeadsCountError = null
        })
        .addCase(fetchCreditLeadsCount.fulfilled,(state,action:any) => {
            state.creditLeadsCountLoading = false
            state.creditLeadsCountError = null
            state.creditLeadsCount = action.payload
        })
        .addCase(fetchCreditLeadsCount.rejected,(state,action) => {
            state.creditLeadsCount = null
            state.creditLeadsCountLoading = false
            state.creditLeadsCountError = action.payload
        })

        .addCase(fetchCreditLoanLeads.pending,(state) => {
            state.creditLeadsLoanloading = true;
            state.creditLeadsLoanError = null
        })
        .addCase(fetchCreditLoanLeads.fulfilled,(state,action:any) => {
            state.creditLeadsLoanloading = false
            state.creditLeadsLoanError = null
            state.creditLeadsLoan = action.payload
        })
        .addCase(fetchCreditLoanLeads.rejected,(state,action) => {
            state.creditLeadsLoan = null
            state.creditLeadsLoanloading = false
            state.creditLeadsLoanError = action.payload
        })

        .addCase(fetchCreditLoanLeadsCount.pending,(state) => {
            state.creditLeadsLoanCountloading = true;
            state.creditLeadsLoanCountError = null
        })
        .addCase(fetchCreditLoanLeadsCount.fulfilled,(state,action:any) => {
            state.creditLeadsLoanCountloading = false
            state.creditLeadsLoanCountError = null
            state.creditLeadsLoanCount = action.payload
        })
        .addCase(fetchCreditLoanLeadsCount.rejected,(state,action) => {
            state.creditLeadsLoanCount = null
            state.creditLeadsLoanCountloading = false
            state.creditLeadsLoanCountError = action.payload
        })


          .addCase(fetchLeadData.pending,(state) => {
            state.leadDataLoading = true;
            state.leadDataError = null
        })
        .addCase(fetchLeadData.fulfilled,(state,action:any) => {
            state.leadDataLoading = false
            state.leadDataError = null
            state.leadData = action.payload
        })
        .addCase(fetchLeadData.rejected,(state,action) => {
            state.leadDataLoading = false
            state.leadData = null
            state.leadDataError = action.payload
        })

         .addCase(fetchLeadDataDocuments.pending,(state) => {
            state.leadDocumentsLoading = true;
            state.leadDocumentsError = null
        })
        .addCase(fetchLeadDataDocuments.fulfilled,(state,action:any) => {
            state.leadDocumentsLoading = false
            state.leadDocumentsError = null
            state.leadDocuments = action.payload
        })
        .addCase(fetchLeadDataDocuments.rejected,(state,action) => {
            state.leadDocumentsLoading = false
            state.leadDocuments = null
            state.leadDocumentsError = action.payload
        })

         .addCase(fetchleadDataDscr.pending,(state) => {
            state.leadDscrLoading = true;
            state.leadDscrError = null
        })
        .addCase(fetchleadDataDscr.fulfilled,(state,action:any) => {
            state.leadDscrLoading = false
            state.leadDscrError = null
            state.leadDscr = action.payload
        })
        .addCase(fetchleadDataDscr.rejected,(state,action) => {
            state.leadDscrLoading = false
            state.leadDscr = null
            state.leadDscrError = action.payload
        })

         .addCase(updateleadDataDscr.pending,(state) => {
            state.dsrUpdateLoading = true;
            state.dsrUpdateError = null
        })
        .addCase(updateleadDataDscr.fulfilled,(state,action:any) => {
            state.dsrUpdateLoading = false
            state.dsrUpdateError = null
            state.dsrUpdate = {result:true}
        })
        .addCase(updateleadDataDscr.rejected,(state,action) => {
            state.dsrUpdateLoading = false
            state.dsrUpdate = null
            state.dsrUpdateError = action.payload
        })


         .addCase(getLoanLeadsData.pending,(state) => {
            state.loanLeadsDataLoading = true;
            state.loanLeadsDataError = null
        })
        .addCase(getLoanLeadsData.fulfilled,(state,action:any) => {
            state.loanLeadsDataLoading = false
            state.loanLeadsDataError = null
            state.loanLeadsData = action.payload
        })
        .addCase(getLoanLeadsData.rejected,(state,action) => {
            state.loanLeadsDataLoading = false
            state.loanLeadsData = null
            state.loanLeadsDataError = action.payload
        })

    }
})

export const {clearDsr} = creditEvaluationSlice.actions
export default creditEvaluationSlice.reducer