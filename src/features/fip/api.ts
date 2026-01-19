 import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../../lib/api";

 export const getFipCounts =async (filters:any) => {

    const token = await AsyncStorage.getItem('token')

    
    const response = await api.get(
                `/logins/fipcount`,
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

 export const getPFipCounts =async (filters:any) => {

    const token = await AsyncStorage.getItem('token')

    
    const response = await api.get(
                `/logins/plfipcount`,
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

 export const getFipData =async (filters:any) => {

    const token = await AsyncStorage.getItem('token')

    try {
    const response = await api.get(
                `/logins/fipDistinctLeads`,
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
        catch(err:any) {
            console.log(err);
            
        }
}

 export const getFipPData =async (filters:any) => {

    const token = await AsyncStorage.getItem('token')

    try {
    const response = await api.get(
                `/logins/plfipDistinctLeads`,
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
        catch(err:any) {
            console.log(err);
            
        }
}


 export const getFipDataById =async (id:any) => {

    const token = await AsyncStorage.getItem('token')

    
    const response = await api.get(
                `/logins/fipDetails/${id}`,
                { 
                 
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}

 export const updateplFIPDetails =async (id:any,data:any) => {

    const token = await AsyncStorage.getItem('token')

    
    const response = await api.put(
                `/logins/fipDetails/${id}`,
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
