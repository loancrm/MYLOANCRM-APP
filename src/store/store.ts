import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/slice';
import bankerReducer from '../features/bankers/slice';
import callBackReducer from '../features/callbacks/slice';
import creditReducer from '../features/creditEvaluation/slice';
import dashBoardReducer from '../features/dashboard/slice';
import disbReducer from '../features/disbursals/slice';
import filesReducer from '../features/files/slice';
import fipReducer from '../features/fip/slice';
import ipAddressReducer from '../features/ipAddress/slice';
import LeadsReducer from '../features/leads/slice';
import LoginsReducer from '../features/logins/slice';
import NotificationReducer from '../features/notifications/slice';
import RejectedReducer from '../features/rejects/slice';
import sanctionReducer from '../features/sanctions/slice';
import snackbarReducer from '../features/snackBar/slice';
import subscriptionReducer from '../features/subscriptions/slice';
import usersReducer from '../features/users/sllice';

export const store = configureStore({ reducer: { 
    auth: authReducer,
    snackbar:snackbarReducer,
    users:usersReducer,
    subscription:subscriptionReducer,
    callback:callBackReducer,
    leads:LeadsReducer,
    files:filesReducer,
    bankers:bankerReducer,
    ipaddress:ipAddressReducer,
    credit:creditReducer,
    dashboard:dashBoardReducer,
    logins:LoginsReducer,
    fip:fipReducer,
    sanction:sanctionReducer,
    disb:disbReducer,
    notifications:NotificationReducer,
    rejected:RejectedReducer
 } });
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;