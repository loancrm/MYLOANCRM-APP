 import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../../lib/api";

 export const getNotifications =async () => {

    const token = await AsyncStorage.getItem('token')

    
    const response = await api.get(
                `/notifications`,
                { 
            
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}
