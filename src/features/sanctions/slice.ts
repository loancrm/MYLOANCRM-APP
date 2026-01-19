import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as api from "./api";

export interface ISanctions {
  sanctionLeadCount: any;
  sanctionLeadCountLoading: boolean;
  sanctionLeadCountError: any;

  sanctionLead: any;
  sanctionLeadLoading: boolean;
  sanctionLeadError: any;

  sanctions: any;
  sanctionsLoading: boolean;
  sanctionError: any;

  update:any;
  updateLoading:boolean;
  updateError:any;
}

const initialState: ISanctions = {
  sanctionLeadCount: null,
  sanctionLeadCountLoading: false,
  sanctionLeadCountError: null,

  sanctionLead: null,
  sanctionLeadLoading: false,
  sanctionLeadError: null,

  sanctions: null,
  sanctionsLoading: false,
  sanctionError: null,

  update:null,
  updateLoading:false,
  updateError:null
};

// ============================
// 📌 Thunks
// ============================

// COUNT
export const getSanctionLeadCount = createAsyncThunk(
  "sanction/count",
  async (filters: any, { rejectWithValue }) => {
    try {
      const response = await api.getSanctionLeadCount(filters);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message);
    }
  }
);

// LIST DATA
export const getSanctionLeadData = createAsyncThunk(
  "sanction/data",
  async (filters: any, { rejectWithValue }) => {
    try {
      const response = await api.getSanctionLeadData(filters);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message);
    }
  }
);

export const updateSanction = createAsyncThunk(
  "sanction/update",
  async (filters: any, { rejectWithValue }) => {
    try {
      const response = await api.putSanctions(filters?.id,filters?.data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message);
    }
  }
);


// ALL SANCTIONS (missing in your code but state exists)
export const getSanctions = createAsyncThunk(
  "sanction/list",
  async (id:any, { rejectWithValue }) => {
    try {
      const response = await api.getSanctions(id);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message);
    }
  }
);

export const getloanSanctionsListCount = createAsyncThunk(
  "sanction/loan/count",
  async (filters:any, { rejectWithValue }) => {
    try {
      const response = await api.getloanSanctionsListCount(filters);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message);
    }
  }
);

export const getloanSanctionsList = createAsyncThunk(
  "sanction/loan/list",
  async (filters:any, { rejectWithValue }) => {
    try {
      const response = await api.getloanSanctionsList(filters);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message);
    }
  }
);

export const putPlapApproved = createAsyncThunk(
  "sanction/plapproved",
  async (filters:any, { rejectWithValue }) => {
    try {
      const response = await api.putPlapApproved(filters?.id,filters?.data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message);
    }
  }
);


// ============================
// 📌 Slice
// ============================

const sanctionSlice = createSlice({
  name: "sanction",
  initialState,
  reducers: {
    clearSanctionData: (state) => {
      state.update = null
      state.updateError = null
    },
  },

  extraReducers: (builder) => {
    // ========== COUNT ==========
    builder.addCase(getSanctionLeadCount.pending, (state) => {
      state.sanctionLeadCountLoading = true;
      state.sanctionLeadCountError = null;
    });
    builder.addCase(getSanctionLeadCount.fulfilled, (state, action) => {
      state.sanctionLeadCountLoading = false;
      state.sanctionLeadCount = action.payload;
    });
    builder.addCase(getSanctionLeadCount.rejected, (state, action) => {
      state.sanctionLeadCountLoading = false;
      state.sanctionLeadCountError = action.payload;
    });

     builder.addCase(getloanSanctionsListCount.pending, (state) => {
      state.sanctionLeadCountLoading = true;
      state.sanctionLeadCountError = null;
    });
    builder.addCase(getloanSanctionsListCount.fulfilled, (state, action) => {
      state.sanctionLeadCountLoading = false;
      state.sanctionLeadCount = action.payload;
    });
    builder.addCase(getloanSanctionsListCount.rejected, (state, action) => {
      state.sanctionLeadCountLoading = false;
      state.sanctionLeadCountError = action.payload;
    });

    // ========== DATA LIST ==========
    builder.addCase(getSanctionLeadData.pending, (state) => {
      state.sanctionLeadLoading = true;
      state.sanctionLeadError = null;
    });
    builder.addCase(getSanctionLeadData.fulfilled, (state, action) => {
      state.sanctionLeadLoading = false;
      state.sanctionLead = action.payload;
    });
    builder.addCase(getSanctionLeadData.rejected, (state, action) => {
      state.sanctionLeadLoading = false;
      state.sanctionLeadError = action.payload;
    });

     builder.addCase(getloanSanctionsList.pending, (state) => {
      state.sanctionLeadLoading = true;
      state.sanctionLeadError = null;
    });
    builder.addCase(getloanSanctionsList.fulfilled, (state, action) => {
      state.sanctionLeadLoading = false;
      state.sanctionLead = action.payload;
    });
    builder.addCase(getloanSanctionsList.rejected, (state, action) => {
      state.sanctionLeadLoading = false;
      state.sanctionLeadError = action.payload;
    });

  

    // ========== ALL SANCTIONS ==========
    builder.addCase(getSanctions.pending, (state) => {
      state.sanctionsLoading = true;
      state.sanctionError = null;
    });
    builder.addCase(getSanctions.fulfilled, (state, action) => {
      state.sanctionsLoading = false;
      state.sanctions = action.payload;
    });
    builder.addCase(getSanctions.rejected, (state, action) => {
      state.sanctionsLoading = false;
      state.sanctionError = action.payload;
    });

    builder.addCase(updateSanction.pending, (state) => {
      state.updateLoading = true;
      state.updateError = null;
    });
    builder.addCase(updateSanction.fulfilled, (state, action) => {
      state.updateLoading = false;
      state.update = {result:true}
    });
    builder.addCase(updateSanction.rejected, (state, action) => {
      state.updateLoading = false;
      state.updateError = action.payload;
    });

      builder.addCase(putPlapApproved.pending, (state) => {
      state.updateLoading = true;
      state.updateError = null;
    });
    builder.addCase(putPlapApproved.fulfilled, (state, action) => {
      state.updateLoading = false;
      state.update = {result:true}
    });
    builder.addCase(putPlapApproved.rejected, (state, action) => {
      state.updateLoading = false;
      state.updateError = action.payload;
    });
  },
});

// ============================
// 📌 Export Reducer + Actions
// ============================

export const { clearSanctionData } = sanctionSlice.actions;
export default sanctionSlice.reducer;
