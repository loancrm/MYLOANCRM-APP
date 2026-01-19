 import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../../lib/api";

 export const getDisbursalsData =async (filters:any) => {

    const token = await AsyncStorage.getItem('token')

    
    const response = await api.get(
                `/logins/disbursals`,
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

 export const getLoanDisbursalsData =async (filters:any) => {

    const token = await AsyncStorage.getItem('token')

    
    const response = await api.get(
                `/logins/pldisbursals`,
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

 export const getDisbursalsCount =async (filters:any) => {

    const token = await AsyncStorage.getItem('token')

    
    const response = await api.get(
                `/logins/disbursalCount`,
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

 export const getLoanDisbursalsCount =async (filters:any) => {

    const token = await AsyncStorage.getItem('token')

    
    const response = await api.get(
                `/logins/pldisbursalCount`,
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

export const getDisbursed =async (id:any) => {

    const token = await AsyncStorage.getItem('token')

    
    const response = await api.get(
                `/logins/disbursed/${id}`,
                { 
                
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}



export const putDisbursals =async (id:any,data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)
    
    const response = await api.put(
                `/logins/disbursed/${id}`,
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

export const putRevenue =async (id:any,data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)
    

    console.log('myreqdata',reqData);
    

    const response = await api.put(
                `/logins/revenueDetails/${id}`,
                reqData,
                { 
                
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            console.log('responsedata',response?.data);
            
            return response.data;

}

 