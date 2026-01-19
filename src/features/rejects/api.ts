 import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../../lib/api";

 export const getRejectedLeadsCount =async (filters:any) => {

    const token = await AsyncStorage.getItem('token')

    
    const response = await api.get(
                `/leads/total`,
                { 
                    params:filters,
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}

 export const getRejectedLeads =async (filters:any) => {

    const token = await AsyncStorage.getItem('token')

    
    const response = await api.get(
                `/leads`,
                { 
                    params:filters,
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}
