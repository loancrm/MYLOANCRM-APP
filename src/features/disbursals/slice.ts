import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as api from "./api";

interface IDisbursals {
  count: any;
  countLoading: boolean;
  countError: any;

  data: any;
  dataLoading: boolean;
  dataError: any;

  disbursed:any,
  disbursedLoading:boolean,
  disbursedError:any,

  updateDisbursal:any,
  updateDisbursalLoading:boolean,
  updateDisbursalError:any,

  updateRevenue:any,
  updateRevenueLoading:boolean,
  updateRevenueError:any
}

const initialState: IDisbursals = {
  count: null,
  countLoading: false,
  countError: null,

  data: null,
  dataLoading: false,
  dataError: null,

    disbursed:null,
  disbursedLoading:false,
  disbursedError:null,
    updateDisbursal:null,
  updateDisbursalLoading:false,
  updateDisbursalError:null,

  updateRevenue:null,
  updateRevenueLoading:false,
  updateRevenueError:null
};

// =========================
// GET DISBURSAL COUNT
// =========================
export const getDisbCount = createAsyncThunk(
  "disb/counts",
  async (filters: any, { rejectWithValue }) => {
    try {
      const response = await api.getDisbursalsCount(filters);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message);
    }
  }
);


export const getLoanDisbCount = createAsyncThunk(
  "disb/counts/loans",
  async (filters: any, { rejectWithValue }) => {
    try {
      const response = await api.getLoanDisbursalsCount(filters);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message);
    }
  }
);

// =========================
// GET DISBURSAL DATA
// =========================
export const getDisbData = createAsyncThunk(
  "disb/data",
  async (filters: any, { rejectWithValue }) => {
    try {
      const response = await api.getDisbursalsData(filters);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message);
    }
  }
);

export const getLoanDisbData = createAsyncThunk(
  "disb/data/loan",
  async (filters: any, { rejectWithValue }) => {
    try {
      const response = await api.getLoanDisbursalsData(filters);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message);
    }
  }
);

export const getDisbursed = createAsyncThunk(
  "disb/data/id",
  async (id: any, { rejectWithValue }) => {
    try {
      const response = await api.getDisbursed(id);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message);
    }
  }
);

export const putDisbursals = createAsyncThunk(
  "disb/put/id",
  async (data: any, { rejectWithValue }) => {
    try {
      const response = await api.putDisbursals(data?.id,data?.data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message);
    }
  }
);

export const putRevenue = createAsyncThunk(
  "disb/rev/id",
  async (data: any, { rejectWithValue }) => {
    try {
      const response = await api.putRevenue(data?.id,data?.data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.message);
    }
  }
);

// =========================
// SLICE
// =========================
const disbSlice = createSlice({
  name: "disbursals",
  initialState,
  reducers: {
    clearDisbState: (state) => {
      state.updateDisbursal = null
      state.updateDisbursalError = null
      state.disbursed = null
    
    },
  },

  extraReducers: (builder) => {
    // ====== COUNT ======
    builder.addCase(getDisbCount.pending, (state) => {
      state.countLoading = true;
      state.countError = null;
    });

    builder.addCase(getDisbCount.fulfilled, (state, action) => {
      state.countLoading = false;
      state.count = action.payload;
      state.countError = null;
    });

    builder.addCase(getDisbCount.rejected, (state, action) => {
      state.countLoading = false;
      state.countError = action.payload;
    });

     builder.addCase(getLoanDisbCount.pending, (state) => {
      state.countLoading = true;
      state.countError = null;
    });

    builder.addCase(getLoanDisbCount.fulfilled, (state, action) => {
      state.countLoading = false;
      state.count = action.payload;
      state.countError = null;
    });

    builder.addCase(getLoanDisbCount.rejected, (state, action) => {
      state.countLoading = false;
      state.countError = action.payload;
    });

    // ====== DATA ======
    builder.addCase(getDisbData.pending, (state) => {
      state.dataLoading = true;
      state.dataError = null;
    });

    builder.addCase(getDisbData.fulfilled, (state, action) => {
      state.dataLoading = false;
      state.data = action.payload;
      state.dataError = null;
    });

    builder.addCase(getDisbData.rejected, (state, action) => {
      state.dataLoading = false;
      state.dataError = action.payload;
    });

      builder.addCase(getLoanDisbData.pending, (state) => {
      state.dataLoading = true;
      state.dataError = null;
    });

    builder.addCase(getLoanDisbData.fulfilled, (state, action) => {
      state.dataLoading = false;
      state.data = action.payload;
      state.dataError = null;
    });

    builder.addCase(getLoanDisbData.rejected, (state, action) => {
      state.dataLoading = false;
      state.dataError = action.payload;
    });

    builder.addCase(getDisbursed.pending, (state) => {
      state.disbursedLoading = true;
      state.disbursedError = null;
    });

    builder.addCase(getDisbursed.fulfilled, (state, action) => {
      state.disbursedLoading = false;
      state.disbursed = action.payload;
      state.disbursedError = null;
    });

    builder.addCase(getDisbursed.rejected, (state, action) => {
      state.disbursedLoading = false;
      state.disbursedError = action.payload;
    });

     builder.addCase(putDisbursals.pending, (state) => {
      state.updateDisbursalLoading = true;
      state.updateDisbursalError = null;
    });

    builder.addCase(putDisbursals.fulfilled, (state, action) => {
      state.updateDisbursalLoading = false;
      state.updateDisbursal = {result:true};
      state.updateDisbursalError = null;
    });

    builder.addCase(putDisbursals.rejected, (state, action) => {
      state.updateDisbursalLoading = false;
      state.updateDisbursalError = action.payload;
    });

      builder.addCase(putRevenue.pending, (state) => {
      state.updateDisbursalLoading = true;
      state.updateDisbursalError = null;
    });

    builder.addCase(putRevenue.fulfilled, (state, action) => {
      state.updateDisbursalLoading = false;
      state.updateDisbursal = {result:true};
      state.updateDisbursalError = null;
    });

    builder.addCase(putRevenue.rejected, (state, action) => {
      state.updateDisbursalLoading = false;
      state.updateDisbursalError = action.payload;
    });
  },
});

export const { clearDisbState } = disbSlice.actions;

export default disbSlice.reducer;
