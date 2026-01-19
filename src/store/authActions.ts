import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppDispatch } from './store';

import { clearToken, setToken, startLoading } from '../features/auth/slice';

export const loadToken = () => async (dispatch: AppDispatch) => {
  dispatch(startLoading());
  const token = await AsyncStorage.getItem('token');
  dispatch(setToken(token));
};


export const logout = () => async (dispatch: AppDispatch) => {
  await AsyncStorage.removeItem('token');
  dispatch(clearToken());
};