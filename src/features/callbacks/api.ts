import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../../lib/api";

 

 export const createAnCallBack = async (data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)

    const response = await api.post(
                `/callbacks`,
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

 export const updateAnCallBack = async (id:any,data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)

    const response = await api.put(
                `/callbacks/${id}`,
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

 export const fetchACallBAck = async (id:any) => {

    const token = await AsyncStorage.getItem('token')
    
    const response = await api.get(
                `/callbacks/${id}`,
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            return response.data;

}
 

 export const getCallBackFilters = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')

    const response = await api.get(
                `/callbacks`,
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

 export const getCallBackFiltersCount = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')
 
    const response = await api.get(
                `/callbacks/total`,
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



 export const AddAnCallBackToArchive = async (id:any,status:any) => {

    const token = await AsyncStorage.getItem('token')
    
    
    const response = await api.put(
                `/callbacks/${id}/changestatus/${status}`,
                {},
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}

 export const AddAnCallBackToLead = async (data:any) => {

    const token = await AsyncStorage.getItem('token')

    const response = await api.post(
                `/leads/callbacktolead`,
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

 export const deleteAnCallBack = async (id:any) => {

    const token = await AsyncStorage.getItem('token')

    const response = await api.delete(
                `/callbacks/${id}`,
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}