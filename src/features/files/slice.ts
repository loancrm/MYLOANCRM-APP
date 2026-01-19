 import { Ifiles } from '@/src/interfaces/files';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as api from './api';


 const initialState:Ifiles = {
    filesData:null,
    filesDataLoading:false,
    filesDataError:null,
    loanFilesData:null,
    loanFilesDataLoading:false,
    loanFilesDataError:null,
     filesCount:null,
    filesCountLoading:false,
    filesCountError:null,
    loanFilesCount:null,
    loanFilesCountLoading:false,
    loanFilesCountError:null,
    leadFilesRemarks:null,
    leadFilesRemarksLoading:false,
    leadFilesRemarksError:null,
     leadProfileData:null,
    leadProfileDataLoading:false,
    leadProfileDataError:null,
    leadFilesDocuments:null,
    leadFilesDocumentsLoading:false,
    leadFilesDocumentsError:null,
    leadFile:null,
    leadFileLoading:false,
    leadFileError:null,
        kycLeadsUpdate:null,
    kycLeadsUpdateloading:false,
    kycLeadsUpdateError:null,
        loanLeadDocs:null,
    loanLeadDocsLoading:false,
    loanLeadDocsError:null,
        loanLeadUpdate:null,
    loanLeadUpdateLoading:false,
    loanLeadUpdateError:null

 }

 export const getFiles =  createAsyncThunk("files",async (filters:any,{rejectWithValue}) => {

      try {
            const response = await api.fetchFiles(  filters)
    
            return response
        }
        catch (error: any) {
            return rejectWithValue(error?.message)
        }

})

 export const getFiledCount =  createAsyncThunk("files/count",async (filters:any,{rejectWithValue}) => {

      try {
            const response = await api.fetchFilesCount(filters)
    
            return response
        }
        catch (error: any) {
            return rejectWithValue(error?.message)
        }

})


 export const getLoanFiles =  createAsyncThunk("files/loan",async (filters:any,{rejectWithValue}) => {
  
    
      try {
            const response = await api.fetchLoanFiles(  filters)
    
            return response
        }
        catch (error: any) {
            return rejectWithValue(error?.message)
        }

})

 export const getLoanLeadDocs =  createAsyncThunk("files/loan/lead/docs",async (id:any,{rejectWithValue}) => {
  
    
      try {
            const response = await api.getLeadLoanDocuments(id)
    
            return response
        }
        catch (error: any) {
            return rejectWithValue(error?.message)
        }

})

 export const getLoanFilesCount =  createAsyncThunk("files/loan/count",async (filters:any,{rejectWithValue}) => {
  
    
      try {
            const response = await api.fetchLoanFilesCount(  filters)
    
            return response
        }
        catch (error: any) {
            return rejectWithValue(error?.message)
        }

})

 export const updateLeadFileRemarks =  createAsyncThunk("files/loan/remarks",async (data:any,{rejectWithValue}) => {

    
      try {

            
            const response = await api.leadFilesUpdateRemarks(data?.id,data?.data)
     
            return response
        }
        catch (error: any) {
                     console.log('callingRemarkserrorError');
            console.log(error);
            return rejectWithValue(error?.message)
        }

})

 export const getLeadProfile =  createAsyncThunk("files/loan/leadProfile",async (id:any,{rejectWithValue}) => {

    
      try {            
            const response = await api.leadProfileApi(id)
     
            return response
        }
        catch (error: any) {
                     console.log('callingRemarkserrorError');
            console.log(error);
            return rejectWithValue(error?.message)
        }

})

 export const getLeadFilesDocs =  createAsyncThunk("files/loan/leadFilesDocs",async (id:any,{rejectWithValue}) => {

    
      try {            
            const response = await api.getLeadDocuments(id)
     
            return response
        }
        catch (error: any) {
                     console.log('callingRemarkserrorError');
            console.log(error);
            return rejectWithValue(error?.message)
        }

})

export const getLeadFile =  createAsyncThunk("files/loan/leadFile",async (id:any,{rejectWithValue}) => {

    
      try {            
            const response = await api.getLeadFiledata(id)
     
            return response
        }
        catch (error: any) {
                     console.log('callingRemarkserrorError');
            console.log(error);
            return rejectWithValue(error?.message)
        }

})

export const putfilesLeadsKyc =  createAsyncThunk("files/loan/leadFile/update",async (data:any,{rejectWithValue}) => {

    
      try {            
            const response = await api.putfilesLeadsKyc(data?.id,data?.data)
     
            return response
        }
        catch (error: any) {
                     console.log('callingRemarkserrorError');
            console.log(error);
            return rejectWithValue(error?.message)
        }

})

export const putfilesLoanLeads =  createAsyncThunk("files/loan/loanLeads/update",async (data:any,{rejectWithValue}) => {

    
      try {            
            const response = await api.putfilesLoanLeadsKyc(data?.id,data?.data)
     
            return response
        }
        catch (error: any) {
                     console.log('callingRemarkserrorError');
            console.log(error);
            return rejectWithValue(error?.message)
        }

})


const filesSlice = createSlice({
    name:'files',
    initialState,
    reducers:{
        clearFilesUpload:(state:any) => {
            state.kycLeadsUpdate = null
            state.loanLeadUpdate = null
            state.loanLeadUpdateError = null
            state.kycLeadsUpdateError = null
        }
    },
    extraReducers:(builder) => {
        builder
        .addCase(getFiles.pending, (state) => {
                                state.filesDataLoading = true;
                                state.filesDataError = null;
                            })
                            .addCase(getFiles.fulfilled, (state, action) => {
                                state.filesDataLoading = false;
                                state.filesDataError = null;
                                state.filesData = action.payload
                            })
                            .addCase(getFiles.rejected, (state, action: any) => {
                                state.filesDataLoading = false;
                                state.filesDataError = action.payload
                            })

            .addCase(getFiledCount.pending, (state) => {
                                state.filesCountLoading = true;
                                state.filesCountError = null;
                            })
                            .addCase(getFiledCount.fulfilled, (state, action) => {
                                state.filesCountLoading = false;
                                state.filesCountError = null;
                                state.filesCount = action.payload
                            })
                            .addCase(getFiledCount.rejected, (state, action: any) => {
                                state.filesCountLoading = false;
                                state.filesCountError = action.payload
                            })

            .addCase(getLoanFiles.pending, (state) => {
                                state.loanFilesDataLoading = true;
                                state.loanFilesDataError = null;
                            })
                            .addCase(getLoanFiles.fulfilled, (state, action) => {
                                state.loanFilesDataLoading = false;
                                state.loanFilesDataError = null;
                                state.loanFilesData = action.payload
                            })
                            .addCase(getLoanFiles.rejected, (state, action: any) => {
                                state.loanFilesDataLoading = false;
                                state.loanFilesDataError = action.payload
                            })


                  .addCase(getLoanFilesCount.pending, (state) => {
                                state.loanFilesCountLoading = true;
                                state.loanFilesCountError = null;
                            })
                            .addCase(getLoanFilesCount.fulfilled, (state, action) => {
                                state.loanFilesCountLoading = false;
                                state.loanFilesCountError = null;
                                state.loanFilesCount = action.payload
                            })
                            .addCase(getLoanFilesCount.rejected, (state, action: any) => {
                                state.loanFilesCountLoading = false;
                                state.loanFilesCountError = action.payload
                            })
 

                 .addCase(updateLeadFileRemarks.pending, (state) => {
                                state.leadFilesRemarksLoading = true;
                                state.leadFilesRemarksError = null;
                            })
                            .addCase(updateLeadFileRemarks.fulfilled, (state, action) => {
                                state.leadFilesRemarksLoading = false;
                                state.leadFilesRemarksError = null;
                                state.leadFilesRemarks = {result:true}
                            })
                            .addCase(updateLeadFileRemarks.rejected, (state, action: any) => {
                                state.leadFilesRemarksLoading = false;
                                state.leadFilesRemarksError = action.payload
                            })

                            .addCase(getLeadProfile.pending, (state) => {
                                state.leadProfileDataLoading = true;
                                state.leadProfileDataError = null;
                            })
                            .addCase(getLeadProfile.fulfilled, (state, action) => {
                                state.leadProfileDataLoading = false;
                                state.leadProfileDataError = null;
                                state.leadProfileData = action.payload
                            })
                            .addCase(getLeadProfile.rejected, (state, action: any) => {
                                state.leadProfileDataLoading = false;
                                state.leadProfileDataError = action.payload
                            })

                            .addCase(getLeadFilesDocs.pending, (state) => {
                                state.leadFilesDocumentsLoading = true;
                                state.leadFilesDocumentsError = null;
                            })
                            .addCase(getLeadFilesDocs.fulfilled, (state, action) => {
                                state.leadFilesDocumentsLoading = false;
                                state.leadFilesDocumentsError = null;
                                state.leadFilesDocuments = action.payload
                            })
                            .addCase(getLeadFilesDocs.rejected, (state, action: any) => {
                                state.leadFilesDocumentsLoading = false;
                                state.leadFilesDocumentsError = action.payload
                            })


                              .addCase(getLeadFile.pending, (state) => {
                                state.leadFileLoading = true;
                                state.leadFileError = null;
                            })
                            .addCase(getLeadFile.fulfilled, (state, action) => {
                                state.leadFileLoading = false;
                                state.leadFileError = null;
                                state.leadFile = action.payload
                            })
                            .addCase(getLeadFile.rejected, (state, action: any) => {
                                state.leadFileLoading = false;
                                state.leadFileError = action.payload
                            })

                                .addCase(putfilesLeadsKyc.pending, (state) => {
                                state.kycLeadsUpdateloading = true;
                                state.kycLeadsUpdateError = null;
                            })
                            .addCase(putfilesLeadsKyc.fulfilled, (state, action) => {
                                state.kycLeadsUpdateloading = false;
                                state.kycLeadsUpdateError = null;
                                state.kycLeadsUpdate = {result:true}
                            })
                            .addCase(putfilesLeadsKyc.rejected, (state, action: any) => {
                                state.kycLeadsUpdateloading = false;
                                state.kycLeadsUpdateError = action.payload
                            })

                                 .addCase(getLoanLeadDocs.pending, (state) => {
                                state.loanLeadDocsLoading = true;
                                state.loanLeadDocsError = null;
                            })
                            .addCase(getLoanLeadDocs.fulfilled, (state, action) => {
                                state.loanLeadDocsLoading = false;
                                state.loanLeadDocsError = null;
                                state.loanLeadDocs = action.payload
                            })
                            .addCase(getLoanLeadDocs.rejected, (state, action: any) => {
                                state.loanLeadDocsLoading = false;
                                state.loanLeadDocsError = action.payload
                            })

                                 .addCase(putfilesLoanLeads.pending, (state) => {
                                state.loanLeadUpdateLoading = true;
                                state.loanLeadUpdateError = null;
                            })
                            .addCase(putfilesLoanLeads.fulfilled, (state, action) => {
                                state.loanLeadUpdateLoading = false;
                                state.loanLeadUpdateError = null;
                                state.loanLeadUpdate = {result:true}
                            })
                            .addCase(putfilesLoanLeads.rejected, (state, action: any) => {
                                state.loanLeadUpdateLoading = false;
                                state.loanLeadUpdateError = action.payload
                            })
        
    }
})


export const {clearFilesUpload} = filesSlice.actions
export default filesSlice.reducer  