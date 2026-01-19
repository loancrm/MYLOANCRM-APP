import api from "@/src/lib/api";
import AsyncStorage from "@react-native-async-storage/async-storage";



 export const fetchFiles = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get(
                `/leads/files`,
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

 export const fetchFilesCount = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get(
                `/leads/files-count`,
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

 export const fetchLoanFiles = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get(
                `/loanleads`,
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

 export const fetchLoanFilesCount = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get(
                `/loanleads/total`,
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


 export const leadFilesUpdateRemarks = async (id:any, data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)


    

    const response = await api.put(
                `/leads/file-remarks/${id}`,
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
 
 export const leadProfileApi = async (id:any) => {

    const token = await AsyncStorage.getItem('token')
    

    const response = await api.get(
                `/leads/lead-data/${id}`,
        
                { 
          
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}


 export const getLeadDocuments = async (id:any) => {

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

export const getLeadFiledata = async (id:any) => {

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

export const putfilesLeadsKyc = async (id:any,data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)

    const response = await api.put(
                `/leads/documents/${id}`,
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


export const getLeadLoanDocuments = async (id:any) => {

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

export const putfilesLoanLeadsKyc = async (id:any,data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)

    const response = await api.put(
                `/loanleads/loanleadsdocuments/${id}`,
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