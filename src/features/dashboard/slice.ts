import { dashBoard } from '@/src/interfaces/dashboard';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as api from './api';

// ---------------------------
// Initial State
// ---------------------------
const initialState: dashBoard = {
    loading: false,
    error: null,
    leads: null,
    callbacks: null,
    credits:null,
    disbursals: null,
    files: null,
    sanctions: null,
    rejections: null,
    users: null,
    active:null,
      LoanLeadsCount:null,
    filesLeadsCount:null,
    creditLedsCount:null,
    sanctionsLeadsCount:null,
    disbursalsLeadsCount:null,
    RejectsCount:null,

    
    leadMetrics:null,
    followupMetrics:null,
    filesMetrics:null,
    filesInProgressMetrics:null,
    sanctionsMetrics:null,
    disbursalsMetrics:null,
    metricsLoading:false,
    metricsError:null,

    fipllistCount:null,
    fipList:null,


    leadsCountSourcedBy:null,
    filesCountSourcedBy:null
};

// ---------------------------
// Thunks
// ---------------------------
export const fetchLeads = createAsyncThunk('dashboard/leads', async (filters:any, { rejectWithValue }) => {
    try {
        return await api.getLeadsCount(filters);
    } catch (error: any) {
        return rejectWithValue(error?.message);
    }
});

export const fetchCredits = createAsyncThunk('dashboard/credits', async (filters:any, { rejectWithValue }) => {
    try {
        return await api.getLeadsCount(filters);
    } catch (error: any) {
        return rejectWithValue(error?.message);
    }
});

export const fetchCallbacks = createAsyncThunk('dashboard/callbacks', async (_, { rejectWithValue }) => {
    try {
        return await api.getCallbacksCount();
    } catch (error: any) {
        return rejectWithValue(error?.message);
    }
});

export const fetchDisbursals = createAsyncThunk('dashboard/disbursals', async (filters:any, { rejectWithValue }) => {
    try {
        return await api.getDisbursalsCount(filters);
    } catch (error: any) {
        return rejectWithValue(error?.message);
    }
});

export const fetchFiles = createAsyncThunk('dashboard/files', async (filters:any, { rejectWithValue }) => {
    try {
        return await api.getLeadsCount(filters);
    } catch (error: any) {
        return rejectWithValue(error?.message);
    }
});

export const fetchSanctions = createAsyncThunk('dashboard/sanctions', async (filters:any, { rejectWithValue }) => {
    try {
        return await api.getSanctionsCount(filters);
    } catch (error: any) {
        return rejectWithValue(error?.message);
    }
});

export const fetchRejections = createAsyncThunk('dashboard/rejections', async (_, { rejectWithValue }) => {
    try {
        return await api.getRejectCounts();
    } catch (error: any) {
        return rejectWithValue(error?.message);
    }
});

export const fetchUsers = createAsyncThunk('dashboard/users', async (_, { rejectWithValue }) => {
    try {
        return await api.getUsers();
    } catch (error: any) {
        return rejectWithValue(error?.message);
    }
});

export const fetchUsersActive = createAsyncThunk('dashboard/users/active', async (_, { rejectWithValue }) => {
    try {
        return await api.getUsersActive();
    } catch (error: any) {
        return rejectWithValue(error?.message);
    }
});

// loan leads
export const fetchLoanLeadsCount = createAsyncThunk('dashboard/LoanLeadsCount', async (filters:any, { rejectWithValue }) => {
    try {
        return await api.getLoanLeadsCount(filters);
    } catch (error: any) {
        return rejectWithValue(error?.message);
    }
});


export const fetchfilesLeadsCount = createAsyncThunk('dashboard/filesLeadsCount', async (filters:any, { rejectWithValue }) => {
    try {
        return await api.getLoanFilesCount(filters);
    } catch (error: any) {
        return rejectWithValue(error?.message);
    }
});


export const fetchcreditLedsCount = createAsyncThunk('dashboard/creditLedsCount', async (filters:any, { rejectWithValue }) => {
    try {
        return await api.getLoanCreditCount(filters);
    } catch (error: any) {
        return rejectWithValue(error?.message);
    }
});

export const fetchsanctionsLeadsCount = createAsyncThunk('dashboard/sanctionsLeadsCount', async (filters:any, { rejectWithValue }) => {
    try {
        return await api.getTotalSanctionedAmount(filters);
    } catch (error: any) {
        return rejectWithValue(error?.message);
    }
});


export const fetchdisbursalsLeadsCount = createAsyncThunk('dashboard/disbursalsLeadsCount', async (filters:any, { rejectWithValue }) => {
    try {
        return await api.getTotaldisburseAmount(filters);
    } catch (error: any) {
        return rejectWithValue(error?.message);
    }
});

export const fetchRejectsCount = createAsyncThunk('dashboard/RejectsCount', async (filters:any, { rejectWithValue }) => {
    try {
        return await api.getLoanRejectCount(filters);
    } catch (error: any) {
        return rejectWithValue(error?.message);
    }
});


// metrics
export const fetchLeadMetrics = createAsyncThunk(
  "metrics/fetchLeadMetrics",
  async (filters: any) => {
    const data = await api.getLeadMetrics(filters);
    return data;
  }
);

export const fetchFollowupMetrics = createAsyncThunk(
  "metrics/fetchFollowupMetrics",
  async (filters: any) => {
    const data = await api.getLeadFollowupsMetrics(filters);
    return data;
  }
);

export const fetchSanctionMetrics = createAsyncThunk(
  "metrics/fetchSanctionMetrics",
  async (filters: any) => {
    const data = await api.getSanctionMetrics(filters);
    return data;
  }
);

export const fetchFilesMetrics = createAsyncThunk(
  "metrics/fetchFilesMetrics",
  async (filters: any) => {
    const data = await api.getFileMetrics(filters);
    return data;
  }
);

export const fetchFilesInProgressMetrics = createAsyncThunk(
  "metrics/fetchFilesInProgressMetrics",
  async (filters: any) => {
    const data = await api.getFilesInpreogressCountMetrics(filters);
    return data;
  }
);

export const fetchDisbursalsMetrics = createAsyncThunk(
  "metrics/fetchDisbursalsMetrics",
  async (filters: any) => {
    const data = await api.getDisbursalsCountMetrics(filters);
    return data;
  }
);

// fip

export const fipleadsCount = createAsyncThunk(
  "metrics/fipleadsCount",
  async (filters: any) => {
    const data = await api.getFipCountLeads(filters);
    return data;
  }
);

export const fipleadslist = createAsyncThunk(
  "metrics/fipleadslist",
  async (filters: any) => {
    const data = await api.getFipLeads(filters);
    return data;
  }
);


export const fetchleadCountSourcedBy = createAsyncThunk(
  "sourcedby/leadCountSourcedBy",
  async (filters: any) => {
    const data = await api.getLeadsCountSourcedBy(filters);
    return data;
  }
);

export const fetchfilesCountSourcedBy = createAsyncThunk(
  "sourcedby/filesCountSourcedBy",
  async (filters: any) => {
    const data = await api.getFilesCountSourcedBy(filters);
    return data;
  }
);
// ---------------------------
// Slice
// ---------------------------
const dashboardSlice = createSlice({
    name: 'dashboard',
    initialState,
    reducers: {
        resetDashboard: () => initialState,
    },
    extraReducers: (builder) => {
        // 🔵 LEADS
        builder.addCase(fetchLeads.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchLeads.fulfilled, (state, action) => {
            state.loading = false;
            state.leads = action.payload;
        });
        builder.addCase(fetchLeads.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });

        // 🔵 CALLBACKS
        builder.addCase(fetchCallbacks.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchCallbacks.fulfilled, (state, action) => {
            state.loading = false;
            state.callbacks = action.payload;
        });
        builder.addCase(fetchCallbacks.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });

        // 🔵 DISBURSALS
        builder.addCase(fetchDisbursals.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchDisbursals.fulfilled, (state, action) => {
            state.loading = false;
            state.disbursals = action.payload;
        });
        builder.addCase(fetchDisbursals.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });

        // 🔵 FILES
        builder.addCase(fetchFiles.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchFiles.fulfilled, (state, action) => {
            state.loading = false;
            state.files = action.payload;
        });
        builder.addCase(fetchFiles.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });

        // 🔵 SANCTIONS
        builder.addCase(fetchSanctions.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchSanctions.fulfilled, (state, action) => {
            state.loading = false;
            state.sanctions = action.payload;
        });
        builder.addCase(fetchSanctions.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });

        // 🔵 REJECTIONS
        builder.addCase(fetchRejections.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchRejections.fulfilled, (state, action) => {
            state.loading = false;
            state.rejections = action.payload;
        });
        builder.addCase(fetchRejections.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });

        // 🔵 USERS
        builder.addCase(fetchUsers.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchUsers.fulfilled, (state, action) => {
            state.loading = false;
            state.users = action.payload;
        });
        builder.addCase(fetchUsers.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });

         builder.addCase(fetchUsersActive.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchUsersActive.fulfilled, (state, action) => {
            state.loading = false;
            state.active = action.payload;
        });
        builder.addCase(fetchUsersActive.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });


        //load leads count
          builder.addCase(fetchLoanLeadsCount.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchLoanLeadsCount.fulfilled, (state, action) => {
            state.loading = false;
            state.LoanLeadsCount = action.payload;
        });
        builder.addCase(fetchLoanLeadsCount.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });


         builder.addCase(fetchfilesLeadsCount.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchfilesLeadsCount.fulfilled, (state, action) => {
            state.loading = false;
            state.filesLeadsCount = action.payload;
        });
        builder.addCase(fetchfilesLeadsCount.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });

                 builder.addCase(fetchcreditLedsCount.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchcreditLedsCount.fulfilled, (state, action) => {
            state.loading = false;
            state.creditLedsCount = action.payload;
        });
        builder.addCase(fetchcreditLedsCount.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });


            builder.addCase(fetchsanctionsLeadsCount.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchsanctionsLeadsCount.fulfilled, (state, action) => {
            state.loading = false;
            state.sanctionsLeadsCount = action.payload;
        });
        builder.addCase(fetchsanctionsLeadsCount.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });

         builder.addCase(fetchdisbursalsLeadsCount.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchdisbursalsLeadsCount.fulfilled, (state, action) => {
            state.loading = false;
            state.disbursalsLeadsCount = action.payload;
        });
        builder.addCase(fetchdisbursalsLeadsCount.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });

         builder.addCase(fetchRejectsCount.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchRejectsCount.fulfilled, (state, action) => {
            state.loading = false;
            state.RejectsCount = action.payload;
        });
        builder.addCase(fetchRejectsCount.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });

         builder.addCase(fetchCredits.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchCredits.fulfilled, (state, action) => {
            state.loading = false;
            state.credits = action.payload;
        });
        builder.addCase(fetchCredits.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });

        // metrics

         // LEADS
    builder.addCase(fetchLeadMetrics.pending, (state) => {
      state.metricsLoading = true;
    });
    builder.addCase(fetchLeadMetrics.fulfilled, (state, action) => {
      state.leadMetrics = action.payload;
      state.metricsLoading = false;
    });
    builder.addCase(fetchLeadMetrics.rejected, (state, action) => {
      state.metricsLoading = false;
      state.metricsError = action.error.message;
    });

    // FOLLOWUPS
    builder.addCase(fetchFollowupMetrics.pending, (state) => {
      state.metricsLoading = true;
    });
    builder.addCase(fetchFollowupMetrics.fulfilled, (state, action) => {
      state.followupMetrics = action.payload;
      state.metricsLoading = false;
    });
    builder.addCase(fetchFollowupMetrics.rejected, (state, action) => {
      state.metricsLoading = false;
      state.metricsError = action.error.message;
    });

    // SANCTIONS
    builder.addCase(fetchSanctionMetrics.pending, (state) => {
      state.metricsLoading = true;
    });
    builder.addCase(fetchSanctionMetrics.fulfilled, (state, action) => {
      state.sanctionsMetrics = action.payload;
      state.metricsLoading = false;
    });
    builder.addCase(fetchSanctionMetrics.rejected, (state, action) => {
      state.metricsLoading = false;
      state.metricsError = action.error.message;
    });

    // FILES
    builder.addCase(fetchFilesMetrics.pending, (state) => {
      state.metricsLoading = true;
    });
    builder.addCase(fetchFilesMetrics.fulfilled, (state, action) => {
      state.filesMetrics = action.payload;
      state.metricsLoading = false;
    });
    builder.addCase(fetchFilesMetrics.rejected, (state, action) => {
      state.metricsLoading = false;
      state.metricsError = action.error.message;
    });

    // FILES IN PROGRESS
    builder.addCase(fetchFilesInProgressMetrics.pending, (state) => {
      state.metricsLoading = true;
    });
    builder.addCase(fetchFilesInProgressMetrics.fulfilled, (state, action) => {
      state.filesInProgressMetrics = action.payload;
      state.metricsLoading = false;
    });
    builder.addCase(fetchFilesInProgressMetrics.rejected, (state, action) => {
      state.metricsLoading = false;
      state.metricsError = action.error.message;
    });

    // DISBURSALS
    builder.addCase(fetchDisbursalsMetrics.pending, (state) => {
      state.metricsLoading = true;
    });
    builder.addCase(fetchDisbursalsMetrics.fulfilled, (state, action) => {
      state.disbursalsMetrics = action.payload;
      state.metricsLoading = false;
    });
    builder.addCase(fetchDisbursalsMetrics.rejected, (state, action) => {
      state.metricsLoading = false;
      state.metricsError = action.error.message;
    });


    // fip

     builder.addCase(fipleadsCount.pending, (state) => {
      state.metricsLoading = true;
    });
    builder.addCase(fipleadsCount.fulfilled, (state, action) => {
      state.fipllistCount = action.payload;
      state.metricsLoading = false;
    });
    builder.addCase(fipleadsCount.rejected, (state, action) => {
      state.metricsLoading = false;
      state.metricsError = action.error.message;
    });

     builder.addCase(fipleadslist.pending, (state) => {
      state.metricsLoading = true;
    });
    builder.addCase(fipleadslist.fulfilled, (state, action) => {
      state.fipList = action.payload;
      state.metricsLoading = false;
    });
    builder.addCase(fipleadslist.rejected, (state, action) => {
      state.metricsLoading = false;
      state.metricsError = action.error.message;
    });


       builder.addCase(fetchleadCountSourcedBy.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchleadCountSourcedBy.fulfilled, (state, action) => {
      state.leadsCountSourcedBy = action.payload;
      state.loading = false;
    });
    builder.addCase(fetchleadCountSourcedBy.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });
 
       builder.addCase(fetchfilesCountSourcedBy.pending, (state) => {
      state.loading = true; 
    });
    builder.addCase(fetchfilesCountSourcedBy.fulfilled, (state, action) => {
      state.filesCountSourcedBy = action.payload;
      state.loading = false;
    });
    builder.addCase(fetchfilesCountSourcedBy.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });
    },
});

// ---------------------------
// Exports
// ---------------------------
export const { resetDashboard } = dashboardSlice.actions;
export default dashboardSlice.reducer;
