 import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../../lib/api";

 export const getCountLeadLogins =async (filters:any) => {

    const token = await AsyncStorage.getItem('token')

    
    const response = await api.get(
                `/leads`,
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

 export const getAllBanks = async () => {

    const token = await AsyncStorage.getItem('token')
   
    const response = await api.get( 
                `/bankers/banks`,
            
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
     
            return response.data;

}

 export const getLeadData = async (id:any) => {

    const token = await AsyncStorage.getItem('token')
   
    const response = await api.get( 
                `/leads/${id}`,
            
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
     
            return response.data;

}

 export const getLoanLeadData = async (id:any) => {

    const token = await AsyncStorage.getItem('token')
   
    const response = await api.get( 
                `/loanleads/${id}`,
            
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
     
            return response.data;

}

 export const saveLogins = async (data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)
   
    const response = await api.post( 
                `/logins`,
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

export const getApprovedLogins = async (id:any) => {

    const token = await AsyncStorage.getItem('token')
   
    const response = await api.get( 
                `/logins/approved/${id}`,
   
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

export const getLoanLeads = async (id:any) => {

    const token = await AsyncStorage.getItem('token')
   
    const response = await api.get( 
                `/loanleads/${id}`,
   
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
     
            return response.data;

}