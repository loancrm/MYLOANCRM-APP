import api from "@/src/lib/api";
import AsyncStorage from "@react-native-async-storage/async-storage";

 export const getIpAddress = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get(
                `/ipAddress`,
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

 export const getIpAddressCount = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get(
                `/ipAddress/total`,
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


 export const getIpAddressbyId = async (id:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get(
                `/ipAddress/${id}`,
                { 
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            console.log("123response:", response.data);
            return response.data;

}

 export const postIpAddress = async (data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)

    const response = await api.post(
                `/ipAddress`,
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

 export const updateIpAddress = async (id:any,data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)

    const response = await api.put(
                `/ipAddress/${id}`,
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

