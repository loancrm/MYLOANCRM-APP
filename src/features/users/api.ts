import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../../lib/api";



export const getUserRoles = async () => {

    const token = await AsyncStorage.getItem('token')

    const response = await api.get(
                "/users/userroles",

                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}

export const createUser = async (data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)

    const response = await api.post(
                "/users",
                reqData,
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}

export const activeUserCount = async (data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)

    const response = await api.post(
                "/users",
                reqData,
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}

export const fetchUsers = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')
   

    const response = await api.get(
                `/users`,
                {
                      params: filters,
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}

export const fetchUsersCount = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')
   

    const response = await api.get(
                `/users/total`,
                {
                      params: filters,
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}


export const getUserById = async (id:any) => {

    const token = await AsyncStorage.getItem('token')
    
    const response = await api.get(
                `/users/${id}`,
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}


export const updateAnUser = async (id:any,data:any) => {

    const token = await AsyncStorage.getItem('token')

    const response = await api.put(
                `/users/${id}`,
                JSON.stringify(data),
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}

export const updateAnUserStatus = async (id:any,data:any) => {

    const token = await AsyncStorage.getItem('token')

    const response = await api.put(
                `/users/${id}/status`,
                JSON.stringify(data),
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}

export const getAccountData = async (id:any) => {

    const token = await AsyncStorage.getItem('token')

    const response = await api.get(
                `/accounts/${id}`,

                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}


export const getDisbursalSourcedBy = async (id:any) => {

    const token = await AsyncStorage.getItem('token')

    const response = await api.get(
                `/logins/disbursals?sourcedBy-eq=${id}`,

                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}

export const getapprovalsSourcedBy = async (id:any) => {

    const token = await AsyncStorage.getItem('token')

    const response = await api.get(
                `/logins/approvals?sourcedBy-eq=${id}`,

                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}

export const getLastMonthLeadsCountSourcedBy = async (id:any) => {

    const token = await AsyncStorage.getItem('token')

    const response = await api.get(
                `/counts/lastmonth/leads?leadInternalStatus-eq=1&sourcedBy-eq=${id}`,

                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}

export const getLeadsCountSourcedBy = async (id:any) => {

    const token = await AsyncStorage.getItem('token')

    const response = await api.get(
                `/leads/total?leadInternalStatus-eq=1&sourcedBy-eq=${id}`,

                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}