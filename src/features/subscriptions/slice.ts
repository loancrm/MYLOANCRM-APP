import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { Isubscription } from '../../interfaces/subscription';
import * as api from './api';

const initialState: Isubscription = {
    activeSubscription: null,
    activeSubscriptionLoading: false,
    activeSubscriptionError: null,
    create: null,
    loading: false,
    error: null,
    subscripitionList:null,
    subscripitionListLoading:false,
    subscripitionListError:null
}

export const getSubs = createAsyncThunk('subscription/active', async (id: any, { rejectWithValue }) => {
    try {
        const response = await api.getSubSubscriptions(id)

        return response
    }
    catch (error: any) {

        console.log('subserror',error);
        
        

        return rejectWithValue(error?.message)
    }
})

export const postSubscription = createAsyncThunk('subscription/create', async (data: any, { rejectWithValue }) => {
    try {
      
        
        const response = await api.postSubscription(data)

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})
//getsubscription slice
export const getSubscriptionList= createAsyncThunk('subscription/list',async(_, { rejectWithValue }) => {
    try {
        const response = await api.getPlans()

        return response
    } catch (error: any) {
        return rejectWithValue(error?.message)
    }          
})
const subscriptionSlice = createSlice({
    name: 'subscription',
    initialState,
    reducers: {
        clearSub: (state: any) => {
            state.create = null
        },
        resetSubs:(state:any) => {
            state.activeSubscription = null;
            state.activeSubscriptionError = null
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getSubs.pending, (state) => {
                state.activeSubscriptionLoading = true;
                state.activeSubscriptionError = null;
            })
            .addCase(getSubs.fulfilled, (state, action) => {
                state.activeSubscriptionLoading = false;
                state.activeSubscriptionError = null;
                console.log(action.payload);
                
                if (action.payload.id){
                    console.log('settingon');
                    
                state.activeSubscription = action.payload}
                else {
                    console.log('settingoff');
                    
                    state.activeSubscription = null;
                    state.activeSubscriptionError = {message:'noPlan'}
                }
            })
            .addCase(getSubs.rejected, (state, action: any) => {
                state.activeSubscriptionLoading = false;
                state.activeSubscriptionError = {message:'noPlan'}
            })
            .addCase(postSubscription.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(postSubscription.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.create = { result: true }
            })
            .addCase(postSubscription.rejected, (state, action: any) => {
                state.loading = false;
                state.error = action.payload
            })
            .addCase(getSubscriptionList.pending, (state) => {
                state.subscripitionListLoading = true;
                state.subscripitionListError = null;
            })
            .addCase(getSubscriptionList.fulfilled, (state,action)=>{
                state.subscripitionListLoading = false;
                state.subscripitionListError = null;
                state.subscripitionList=action.payload
            })
            .addCase(getSubscriptionList.rejected, (state,action:any)=>{
                state.subscripitionListLoading = false;
                state.subscripitionListError = action.payload
            })
    }
})
export const { clearSub,resetSubs } = subscriptionSlice.actions
export default subscriptionSlice.reducer