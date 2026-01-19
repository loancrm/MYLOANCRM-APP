import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../../lib/api";


 export const getCreditEvaluation = async (filters:any) => {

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

 export const getCreditEvaluationCount = async (filters:any) => {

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
 


 export const getCreditEvaluationLoan = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')
  
    const response = await api.get(
                `/loanleads`,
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

 export const getCreditEvaluationLoanCount = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')
  
    const response = await api.get(
                `/loanleads/total`,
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

 export const leadDataapi = async (id:any) => {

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

export const leadDataDocumentsapi = async (id:any) => {

    const token = await AsyncStorage.getItem('token')
  
    const response = await api.get(
                `/leads/documents/${id}`,
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}

export const leadDataDscrapi = async (id:any) => {

    const token = await AsyncStorage.getItem('token')
  
    const response = await api.get(
                `/leads/dscr_ratio/${id}`,
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}

export const updateDsrValuesapi = async (id:any,data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)
    const response = await api.put(
                `/leads/dscr_ratio/${id}`,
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

export const fetchloanLeadsDataapi = async (id:any) => {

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
