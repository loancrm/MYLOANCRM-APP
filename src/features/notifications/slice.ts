import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as api from './api';

interface INotifications {

    notifications:any,
    notificationsLoading:boolean,
    notificationsError:any

}

const initialState: INotifications = {
        notifications:[],
    notificationsLoading:false,
    notificationsError:null
}

export const fetchNotifications = createAsyncThunk('users/roles', async (_, { rejectWithValue }) => {
    try {
        const response = await api.getNotifications()

        return response
    }
    catch (error: any) {
        return rejectWithValue(error?.message)
    }
})

const notificationsSlice = createSlice({
    name: 'notifications',
    initialState,
    reducers: {
        clearCreate:(state:any) => {
            state.create = null;
        } 
    }, 
    extraReducers: (builder) => {
        builder
            .addCase(fetchNotifications.pending, (state) => {
                state.notificationsLoading = true;
                state.notificationsError = null;
            })
            .addCase(fetchNotifications.fulfilled, (state, action) => {
                state.notificationsLoading = false;
                state.notificationsError = null;
                state.notifications = action.payload
            })
            .addCase(fetchNotifications.rejected, (state, action: any) => {
                state.notificationsLoading = false;
                state.notificationsError = action.payload
            })
        }}
    )


    export default notificationsSlice?.reducer