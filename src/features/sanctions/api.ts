import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../../lib/api";

 export const getSanctionLeadCount =async (filters:any) => {

    const token = await AsyncStorage.getItem('token')

    
    const response = await api.get(
                `/logins/approvalCount`,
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


 export const getSanctionLeadData =async (filters:any) => {

    const token = await AsyncStorage.getItem('token')

    
    const response = await api.get(
                `/logins/approvals`,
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


 export const getSanctions =async (id:any) => {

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
            
            return response.data;

}

export const putSanctions =async (id:any,data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)
    try {
    const response = await api.put(
                `/logins/approved/${id}`,
                reqData,
                { 
                 
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            console.log('sacntion',response?.data);
            
            return response.data;}
            catch (err:any) {
                console.log(err);
                
            }

}


export const getloanSanctionsListCount =async (data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)
    try {
    const response = await api.get(
                `/logins/plapprovalCount`,
               
                { 
                 params:data,
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            console.log('sacntion',response?.data);
            
            return response.data;}
            catch (err:any) {
                console.log(err);
                
            }

}

export const getloanSanctionsList =async (data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)
    try {
    const response = await api.get( 
                `/logins/plapprovals`,
               
                { 
                 params:data,
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            console.log('sacntion',response);
            
            return response.data;}
            catch (err:any) {
                console.log(err);
                
            }

}

export const putPlapApproved =async (id:any,data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)
    try {
    const response = await api.put( 
                `/logins/plapproved/${id}`,
               reqData,
                { 
               
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            console.log('sacntion',response);
            
            return response.data;}
            catch (err:any) {
                console.log(err);
                
            }

}

