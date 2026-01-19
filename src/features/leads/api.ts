import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../../lib/api";


 export const createAnLead = async (data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)

    const response = await api.post(
                `/leads`,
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

 export const handleSearchTheLeads = async (filters:any) => {

      const token = await AsyncStorage.getItem('token')
      
    const response = await api.post(
                `/leads/search`,
        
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

 export const getLeadDataById = async (id:any) => {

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

 export const getLoanLeadDataById = async (id:any) => {

    const token = await AsyncStorage.getItem('token')
    

    const response = await api.get(
                `/loanleads/getallloandata/${id}`,
              
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            
            return response.data;

}

 export const createAnLoanLead = async (data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)

    const response = await api.post(
                `/loanleads`,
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

export const updateAnLead = async (id:any,data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)

    const response = await api.put(
                `/leads/${id}`,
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

export const updateAnLoanLead = async (id: any, data: any) => {
  try {
    const token = await AsyncStorage.getItem('token');
    const reqData = JSON.stringify(data);

    const response = await api.put(`/loanleads/${id}`, reqData, {
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
    });
    
    return response.data;
  } catch (error: any) {
    console.log("API error:", error.response);
    // Return the entire error response, so the thunk can handle it
    if (error.response) {
      return error.response; // contains status, data, headers, etc.
    }
    throw error;
  } 
};



 export const fetchLeads = async (filters:any) => {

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


 export const fetchLoanLeadsCount = async (filters:any) => {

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


 export const fetchLoanLeads = async (filters:any) => {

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


 export const fetchLeadsCount = async (filters:any) => {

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



 export const changeLeadStatus = async (id:any,status:any) => {

    const token = await AsyncStorage.getItem('token')
  console.log('thisid',id);
  

    const response = await api.put(
                `/leads/${id}/changestatus/${status}`,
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

 export const sendToCreditEvaluation = async (id:any) => {

    const token = await AsyncStorage.getItem('token')
  const reqData = JSON.stringify({id:id})

    const response = await api.post( 
                `/createTable/insertidDscrTable`,
               reqData,
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization":`Bearer ${token}`
                    },
                }
            );
            console.log("sendToCreditEvaluation:", response.data);
            return response.data;

}


 export const changeLoanLeadStatus = async (id:any,status:any) => {

    const token = await AsyncStorage.getItem('token')

  console.log('loan leads status change',id,status);
  console.log(`/loanleads/${id}/changestatus/${status}`);
  
  
    const response = await api.put(
                `/loanleads/${id}/changestatus/${status}`,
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

 export const fetchLeadsFileFilters = async (filters:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get('/leads/files', {
  params: filters,
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`
  }
});
            
            return response.data;

}


 export const fetchLeadById = async (id:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get(`/leads/${id}`, {
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`
  }
});
            
            return response.data;

}

 export const fetchLoanLeadById = async (id:any) => {

    const token = await AsyncStorage.getItem('token')


    const response = await api.get(`/loanleads/${id}`, {
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`
  }
});
            
            return response.data;

}


 export const addTheLeadToFiles = async (data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)

    const response = await api.post(`/createTable/insertidleaddocumentsTable`,reqData, {
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`
  }
});
            
            return response.data;

}


 export const fileSendToCreditEvalutionApi = async (data:any) => {

    const token = await AsyncStorage.getItem('token')
    const reqData = JSON.stringify(data)

    const response = await api.post(`/createTable/insertidDscrTable`,reqData, {
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`
  }
});
            
            return response.data;

}





