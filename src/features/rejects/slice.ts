import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as api from "../leads/api";

interface INotifications {
  leads: any;
  leadsLoading: any;
  leadsError: any;
  leadsCount: any;
}

const initialState: INotifications = {
  leads: [],
  leadsLoading: false,
  leadsError: null,
  leadsCount: null,
};

// ================== Thunks ==================

export const fetchLeads = createAsyncThunk(
  "lead/fetch",
  async (filters: any, { rejectWithValue }) => {
    try {
      const response = await api.fetchLeads(filters);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message);
    }
  }
);

export const fetchLeadsCount = createAsyncThunk(
  "lead/count",
  async (filters: any, { rejectWithValue }) => {
    try {
      const response = await api.fetchLeadsCount(filters);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message);
    }
  }
);

export const fetchLoanLeads = createAsyncThunk(
  "lead/loan/fetch",
  async (filters: any, { rejectWithValue }) => {
    try {
      const response = await api.fetchLoanLeads(filters);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message);
    }
  }
);

export const fetchLoanLeadsCount = createAsyncThunk(
  "lead/loan/count",
  async (filters: any, { rejectWithValue }) => {
    try {
      const response = await api.fetchLoanLeadsCount(filters);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message);
    }
  }
);

// ================== Slice ==================

const RejectsSlice = createSlice({
  name: "rejects",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // ---- Fetch Leads ----
      .addCase(fetchLeads.pending, (state) => {
        state.leadsLoading = true;
        state.leadsError = null;
        state.leads = [];
      })
      .addCase(fetchLeads.fulfilled, (state, action) => {
        state.leadsLoading = false;
        state.leadsError = null;
        state.leads = action.payload;
      })
      .addCase(fetchLeads.rejected, (state, action: any) => {
        state.leadsLoading = false;
        state.leadsError = action.payload;
      })

   
        .addCase(fetchLoanLeads.pending, (state) => {
        state.leadsLoading = true;
        state.leadsError = null;
        state.leads = [];
      })
      .addCase(fetchLoanLeads.fulfilled, (state, action) => {
        state.leadsLoading = false;
        state.leadsError = null;
        state.leads = action.payload;
      })
      .addCase(fetchLoanLeads.rejected, (state, action: any) => {
        state.leadsLoading = false;
        state.leadsError = action.payload;
      })

      .addCase(fetchLeadsCount.pending, (state) => {
                              state.leadsLoading = true;
                              state.leadsError = null;
                          })
                          .addCase(fetchLeadsCount.fulfilled, (state, action) => {
                              state.leadsLoading = false;
                              state.leadsError = null;
                              state.leadsCount = action.payload || 0
                          })
                          .addCase(fetchLeadsCount.rejected, (state, action: any) => {
                              state.leadsLoading = false;
                              state.leadsError = action.payload
                          })

                           .addCase(fetchLoanLeadsCount.pending, (state) => {
                                                  state.leadsLoading = true;
                                                  state.leadsError = null;
                                              })
                                              .addCase(fetchLoanLeadsCount.fulfilled, (state, action) => {
                                                  state.leadsLoading = false;
                                                  state.leadsError = null;
                                                  state.leadsCount = action.payload || 0
                                              })
                                              .addCase(fetchLoanLeadsCount.rejected, (state, action: any) => {
                                                  state.leadsLoading = false;
                                                  state.leadsError = action.payload
                                              })
  },
});

export default RejectsSlice.reducer;
