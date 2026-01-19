import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../../lib/api";


 export const getLeadsCount = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get( 
                `/counts/leads`,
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

 export const getLeadsCountSourcedBy = async (id:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get( 
                `/counts/leads?sourcedBy-eq=${id}`,
                {
                 
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
     
            return response.data;

}

 export const getFilesCountSourcedBy = async (id:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get( 
                `/counts/files?sourcedBy-eq=${id}`,
                {
                 
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
     
            return response.data;

}

 export const getCallbacksCount = async () => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get( 
                `/counts/callback`,
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
     
            return response.data;

}

 export const getDisbursalsCount = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get( 
                `/logins/totaldisbsum`,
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

 export const getFilesCount = async () => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get( 
                `/counts/files`,
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
     
            return response.data;

}

 export const getSanctionsCount = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get( 
                `/logins/totalsancsum`,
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

 export const getRejectCounts = async () => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get( 
                `/logins/rejectedCount`,
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
     
            return response.data;

}

 export const getUsers = async () => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get( 
                `/users`,
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
     
            return response.data;

}

 export const getUsersActive = async () => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get( 
                `/users/active`,
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
     
            return response.data;

}

 export const getCredits = async () => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get( 
                `/users/active`,
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
     
            return response.data;

}

// loan leads

 export const getTotalSanctionedAmount = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get( 
                `/logins/totalsancsum`,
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

 export const getTotaldisburseAmount = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get( 
                `/logins/totaldisbsum`,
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

 export const getLoanLeadsCount = async (filters:any) => {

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

export const getLoanFilesCount= async (filters:any) => {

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

export const getLoanCreditCount= async (filters:any) => {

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


export const getLoanRejectCount= async (filters:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get( 
                `/logins/plrejectedCount`,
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


// agentbased metrics

export const getLeadMetrics= async (filters:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get( 
                `/counts/leads`,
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

export const getLeadFollowupsMetrics = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get( 
                `/leads/total`,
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

export const getSanctionMetrics= async (filters:any) => {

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

export const getFileMetrics= async (filters:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get( 
                `/counts/files`,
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

export const getFilesInpreogressCountMetrics= async (filters:any) => {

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


export const getDisbursalsCountMetrics= async (filters:any) => {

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


export const getFipCountLeads= async (filters:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get( 
                `/logins/fipcoun`,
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

export const getFipLeads= async (filters:any) => {

    const token = await AsyncStorage.getItem('token')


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
