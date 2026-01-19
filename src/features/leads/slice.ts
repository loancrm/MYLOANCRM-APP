import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { IleadsSlice } from '../../interfaces/leads';
import * as api from './api';

const initialState:IleadsSlice = {
    createLead:null,
    createLeadLoading:false,
    createLeadError:null,
    leads:null,
    leadsLoading:false,
    leadsError:null,
    changeLeadStatus:null,
    changeLeadStatusLoading:false,
    changeLeadStatusError:null,
     leadFiles:null,
    leadFilesLoading:false,
    leadFilesError:null,
    leadDetails:null,
    leadDetailsLoading:false,
    leadDetailsError:null,
    updateLead:null,
    updateLeadLoading:false,
    updateLeadError:null,
        addLeadToFiles:null,
    addLeadToFilesLoading:false,
    addLeadToFilesError:null,
      fileSendToCreditEvalution:null,
    fileSendToCreditEvalutionLoading:false,
    fileSendToCreditEvalutionError:null,
    leadsCount:null,
    leadsCountLoading:false,
    leadsCountError:null,
        createLoanLead:null,
    createLoanLeadLoading:false,
    createLoanLeadError:null,
    loanLeadStatus:null,
    loanLeadStatusloading:false,
    loanLeadStatusError:null,
    
    sendToCreditEvaluation:null,
    sendToCreditEvaluationLoading:false,
    sendToCreditEvaluationError:null,

    leadDataById:null,
    leadDataByIdLoading:false,
    leadDataByIdError:null,
        search:null,
    searchLoading:false,
    searchError:null
}

export const postCreateLead = createAsyncThunk('lead/create', async (data:any, { rejectWithValue }) => {
    try {

        delete data?.businessVintage
        delete data?.email

        const response = await api.createAnLead(data)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})


export const postCreateAnLoanLead = createAsyncThunk('lead/loanLead/create', async (data:any, { rejectWithValue }) => {
    

    
    try {

        const nb = data?.natureofBusiness

        delete data?.natureOfBusiness

        const reqData = {
            ...data,
            natureofBusiness:nb
        }



        const response = await api.createAnLoanLead(reqData)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})


export const postToCreditEvaluation = createAsyncThunk('lead/loanLead/create', async (id:any, { rejectWithValue }) => {
    


    
    
    try {

      


        const response = await api.sendToCreditEvaluation(id)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})


export const postUpdateLead = createAsyncThunk('lead/udate', async (data:any, { rejectWithValue }) => {
    try {
            delete data?.data?.businessVintage
                delete data?.data?.email

                console.log('mysubdata',data);
                

        const response = await api.updateAnLead(data.id,data?.data)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const postUpdateLoanLead = createAsyncThunk('lead/loan/udate', async (data:any, { rejectWithValue }) => {
    try {
        const response = await api.updateAnLoanLead(data.id,data?.data)

 
        

        if (response?.affectedRows ) {
            return {result:true}
        }
        else  if (response){
            return rejectWithValue(response?.data)
        }

    }
    catch (error: any) {

        console.log('this is my errr');
        console.log(error);
        
        

        return rejectWithValue(error?.message)
    }
})

export const fetchLeads = createAsyncThunk('lead/fetch', async (filters:any, { rejectWithValue }) => {
    try {

      
        
        const response = await api.fetchLeads(  filters)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const fetchLeadsCount = createAsyncThunk('lead/count', async (filters:any, { rejectWithValue }) => {
    try {
        const response = await api.fetchLeadsCount(  filters)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const fetchLoanLeads = createAsyncThunk('lead/loan/fetch', async (filters:any, { rejectWithValue }) => {
    try {
   
        
        const response = await api.fetchLoanLeads(  filters)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const fetchLoanLeadsCount = createAsyncThunk('lead/loan/count', async (filters:any, { rejectWithValue }) => {
    try {
        const response = await api.fetchLoanLeadsCount(  filters)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const changeLeadStatusSlice = createAsyncThunk('lead/status', async (data:any, { rejectWithValue }) => {
    try {
        const response = await api.changeLeadStatus(data?.id,data?.status)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const changeLoanLeadStatusSlice = createAsyncThunk('leadloan/status', async (data:any, { rejectWithValue }) => {
    try {
        const response = await api.changeLoanLeadStatus(data?.id,data?.status)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const fetchLeadFiles = createAsyncThunk('lead/files', async (filter:any, { rejectWithValue }) => {
    try {
        const response = await api.fetchLeadsFileFilters(filter)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})


export const fetchLeadById = createAsyncThunk('lead/:id', async (id:any, { rejectWithValue }) => {
    try {
        const response = await api.fetchLeadById(id)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const fetchLoanLeadById = createAsyncThunk('lead/loan/:id', async (id:any, { rejectWithValue }) => {
    try {
        const response = await api.fetchLoanLeadById(id)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})



export const PostaddLeadToFiles = createAsyncThunk('lead/toFiles', async (data:any, { rejectWithValue }) => {
    try {
        console.log("requestBody",JSON.stringify(data));
        
        const response = await api.addTheLeadToFiles(data)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const PostSendFileToCreditEvaluation = createAsyncThunk('lead/sendFiles/creditEvaluation', async (data:any, { rejectWithValue }) => {
    try {
        console.log("requestBody",JSON.stringify(data));
        
        const response = await api.fileSendToCreditEvalutionApi(data)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const fetchLeaddataById = createAsyncThunk('lead/data/byid', async (id:any, { rejectWithValue }) => {
    try {
        
        const response = await api.getLeadDataById(id)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})


export const fetchLoanLeaddataById = createAsyncThunk('lead/Loandata/byid', async (id:any, { rejectWithValue }) => {
    try {
        
        const response = await api.getLoanLeadDataById(id)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

export const getSearchResults = createAsyncThunk('lead/search', async (data:any, { rejectWithValue }) => {
    try {
        console.log('searchfilters',data);
        
        const response = await api.handleSearchTheLeads(data)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

const leadsSlice = createSlice({
    name:'leads',
    initialState,
    reducers:{
        clearLeadsCreate:(state:any) => {
            state.leadDetails = null
            state.createAnLead = null
            state.createAnLoanLead = null
            state.createLoanLeadError = null
            state.updateAnLoanLead = null
            state.updateAnLead = null
            state.updateLeadError = null
               state.updateLeadLoading = false;
                        state.updateLeadError = null;
                        state.updateLead = null
                          state.createLoanLeadLoading = false;
                        state.createLoanLeadError = null;
                        state.createLoanLead = null
                        state.createLead = null
        },
        leadStatusClear:(state:any) => {
            state.changeLeadStatusError = null
            state.changeLeadStatus = null
        },
        clearLeadById:(state:any) => {
            state.clearLeadById = null
        },
        clearSearch:(state:any) => {
            state.search = null
        }
    },
    extraReducers:(builder) => {
        builder
                    .addCase(postCreateLead.pending, (state) => {
                        state.createLeadLoading = true;
                        state.createLeadError = null;
                    })
                    .addCase(postCreateLead.fulfilled, (state, action) => {
                        state.createLeadLoading = false;
                        state.createLeadError = null;
                        state.createLead = {result:true}
                    })
                    .addCase(postCreateLead.rejected, (state, action: any) => {
                        state.createLeadLoading = false;
                        state.createLeadError = action.payload
                    })
                    
                     .addCase(fetchLeads.pending, (state) => {
                        state.leadsLoading = true;
                        state.leadsError = null;
                         state.leads = [];
                    })
                    .addCase(fetchLeads.fulfilled, (state, action) => {
                        state.leadsLoading = false;
                        state.leadsError = null;
                        state.leads = action.payload
                    })
                    .addCase(fetchLeads.rejected, (state, action: any) => {
                        state.leadsLoading = false;
                        state.leadsError = action.payload
                    })


                    .addCase(fetchLoanLeads.pending, (state) => {
                        state.leadsLoading = true;
                        state.leadsError = null;
                         state.leads = [];
                    })
                    .addCase(fetchLoanLeads.fulfilled, (state, action) => {
                        state.leadsLoading = false;
                        state.leadsError = null;
                        state.leads = action.payload
                    })
                    .addCase(fetchLoanLeads.rejected, (state, action: any) => {
                        state.leadsLoading = false;
                        state.leadsError = action.payload
                    })

                      .addCase(changeLeadStatusSlice.pending, (state) => {
                        state.changeLeadStatusLoading = true;
                        state.changeLeadStatusError = null;
                    })
                    .addCase(changeLeadStatusSlice.fulfilled, (state, action) => {
                        state.changeLeadStatusLoading = false;
                        state.changeLeadStatusError = null;
                        state.changeLeadStatus = action.payload
                    })
                    .addCase(changeLeadStatusSlice.rejected, (state, action: any) => {
                        state.changeLeadStatusLoading = false;
                        state.changeLeadStatusError = action.payload
                    })

                     .addCase(fetchLeadFiles.pending, (state) => {
                        state.leadFilesLoading = true;
                        state.leadFilesError = null;
                    })
                    .addCase(fetchLeadFiles.fulfilled, (state, action) => {
                        state.leadFilesLoading = false;
                        state.leadFilesError = null;
                        state.leadFiles = action.payload
                    })
                    .addCase(fetchLeadFiles.rejected, (state, action: any) => {
                        state.leadFilesLoading = false;
                        state.leadFilesError = action.payload
                    })

                     .addCase(fetchLeadById.pending, (state) => {
                        state.leadDetailsLoading = true;
                        state.leadDetailsError = null;
                    })
                    .addCase(fetchLeadById.fulfilled, (state, action) => {
                        state.leadDetailsLoading = false;
                        state.leadDetailsError = null;
                        state.leadDetails = action.payload
                    })
                    .addCase(fetchLeadById.rejected, (state, action: any) => {
                        state.leadDetailsLoading = false;
                        state.leadDetailsError = action.payload
                    })


                      .addCase(fetchLoanLeadById.pending, (state) => {
                        state.leadDetailsLoading = true;
                        state.leadDetailsError = null;
                    })
                    .addCase(fetchLoanLeadById.fulfilled, (state, action) => {
                        state.leadDetailsLoading = false;
                        state.leadDetailsError = null;
                        state.leadDetails = action.payload
                    })
                    .addCase(fetchLoanLeadById.rejected, (state, action: any) => {
                        state.leadDetailsLoading = false;
                        state.leadDetailsError = action.payload
                    })

                     .addCase(postUpdateLead.pending, (state) => {
                        state.updateLeadLoading = true;
                        state.updateLeadError = null;
                    })
                    .addCase(postUpdateLead.fulfilled, (state, action) => {
                        state.updateLeadLoading = false;
                        state.updateLeadError = null;
                        state.updateLead = action.payload
                    })
                    .addCase(postUpdateLead.rejected, (state, action: any) => {
                        state.updateLeadLoading = false;
                        state.updateLeadError = action.payload
                    })

                     .addCase(postUpdateLoanLead.pending, (state) => {
                        state.updateLeadLoading = true;
                        state.updateLeadError = null;
                    })
                    .addCase(postUpdateLoanLead.fulfilled, (state, action) => {
                        state.updateLeadLoading = false;
                        state.updateLeadError = null;
                        state.updateLead = action.payload
                         console.log('errorpay',action.payload);
                    })
                    .addCase(postUpdateLoanLead.rejected, (state, action: any) => {
                        state.updateLeadLoading = false;
                        console.log('errorpay',action.payload);
                        
                        state.updateLeadError = action.payload
                    })

                    
                     .addCase(PostaddLeadToFiles.pending, (state) => {
                        state.addLeadToFilesLoading = true;
                        state.addLeadToFilesError = null;
                    })
                    .addCase(PostaddLeadToFiles.fulfilled, (state, action) => {
                        state.addLeadToFilesLoading = false;
                        state.addLeadToFilesError = null;
                        state.addLeadToFiles = action.payload
                    })
                    .addCase(PostaddLeadToFiles.rejected, (state, action: any) => {
                        state.addLeadToFilesLoading = false;
                        state.addLeadToFilesError = action.payload
                    })

                     .addCase(PostSendFileToCreditEvaluation.pending, (state) => {
                        state.fileSendToCreditEvalutionLoading = true;
                        state.fileSendToCreditEvalutionError = null;
                    })
                    .addCase(PostSendFileToCreditEvaluation.fulfilled, (state, action) => {
                        state.fileSendToCreditEvalutionLoading = false;
                        state.fileSendToCreditEvalutionError = null;
                        state.fileSendToCreditEvalution = action.payload
                    })
                    .addCase(PostSendFileToCreditEvaluation.rejected, (state, action: any) => {
                        state.fileSendToCreditEvalutionLoading = false;
                        state.fileSendToCreditEvalutionError = action.payload
                    })

                    .addCase(fetchLeadsCount.pending, (state) => {
                        state.leadsCountLoading = true;
                        state.leadsCountError = null;
                    })
                    .addCase(fetchLeadsCount.fulfilled, (state, action) => {
                        state.leadsCountLoading = false;
                        state.leadsCountError = null;
                        state.leadsCount = action.payload || 0
                    })
                    .addCase(fetchLeadsCount.rejected, (state, action: any) => {
                        state.leadsCountLoading = false;
                        state.leadsCountError = action.payload
                    })

                     .addCase(fetchLoanLeadsCount.pending, (state) => {
                        state.leadsCountLoading = true;
                        state.leadsCountError = null;
                    })
                    .addCase(fetchLoanLeadsCount.fulfilled, (state, action) => {
                        state.leadsCountLoading = false;
                        state.leadsCountError = null;
                        state.leadsCount = action.payload || 0
                    })
                    .addCase(fetchLoanLeadsCount.rejected, (state, action: any) => {
                        state.leadsCountLoading = false;
                        state.leadsCountError = action.payload
                    })


                     .addCase(postCreateAnLoanLead.pending, (state) => {
                        state.createLoanLeadLoading = true;
                        state.createLoanLeadError = null;
                    })
                    .addCase(postCreateAnLoanLead.fulfilled, (state, action) => {
                        state.createLoanLeadLoading = false;
                        state.createLoanLeadError = null;
                        state.createLoanLead = action.payload
                    })
                    .addCase(postCreateAnLoanLead.rejected, (state, action: any) => {
                        state.createLoanLeadLoading = false;
                        state.createLoanLeadError = action.payload
                    })


                    
                     .addCase(changeLoanLeadStatusSlice.pending, (state) => {
                        state.loanLeadStatusloading = true;
                        state.loanLeadStatusError = null;
                    })
                    .addCase(changeLoanLeadStatusSlice.fulfilled, (state, action) => {
                        state.loanLeadStatusloading = false;
                        state.loanLeadStatusError = null;
                        state.loanLeadStatus = action.payload
                    })
                    .addCase(changeLoanLeadStatusSlice.rejected, (state, action: any) => {
                        state.loanLeadStatusloading = false;
                        state.loanLeadStatusError = action.payload
                    })


                      .addCase(fetchLeaddataById.pending, (state) => {
                        state.leadDataByIdLoading = true;
                        state.leadDataByIdError = null;
                    })
                    .addCase(fetchLeaddataById.fulfilled, (state, action) => {
                        state.leadDataByIdLoading = false;
                        state.leadDataByIdError = null;
                        state.leadDataById = action.payload
                    })
                    .addCase(fetchLeaddataById.rejected, (state, action: any) => {
                        state.leadDataByIdLoading = false;
                        state.leadDataByIdError = action.payload
                    })

                     .addCase(fetchLoanLeaddataById.pending, (state) => {
                        state.leadDataByIdLoading = true;
                        state.leadDataByIdError = null;
                    })
                    .addCase(fetchLoanLeaddataById.fulfilled, (state, action) => {
                        state.leadDataByIdLoading = false;
                        state.leadDataByIdError = null;
                        state.leadDataById = action.payload
                    })
                    .addCase(fetchLoanLeaddataById.rejected, (state, action: any) => {
                        state.leadDataByIdLoading = false;
                        state.leadDataByIdError = action.payload
                    })

                         .addCase(getSearchResults.pending, (state) => {
                        state.searchLoading = true;
                        state.searchError = null;
                    })
                    .addCase(getSearchResults.fulfilled, (state, action) => {
                        state.searchLoading = false;
                        state.searchError = null;
                        state.search = action.payload
                    })
                    .addCase(getSearchResults.rejected, (state, action: any) => {
                        state.searchLoading = false;
                        state.searchError = action.payload
                    })
                    
    }

})

export const {clearSearch, clearLeadsCreate,leadStatusClear,clearLeadById} = leadsSlice.actions

export default leadsSlice.reducer