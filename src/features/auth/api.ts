import axios from "axios";
import { api } from "../../lib/api";

export const loginUser = async (credentials: { username: string; password: string }) => {

  try {
    const response = await api.post(
            "/user/login",
            JSON.stringify(credentials),
            {
                headers: {
                    "Content-Type": "application/json",
                },
            } 
        );
       
        return response.data;

  }
catch (error: any) {
    console.log("API error:", error?.message);
    // Return the entire error response, so the thunk can handle it
    if (error.response) {
      return error.response; // contains status, data, headers, etc.
    }
    else {
      return {message:'Network Error'}
    }
 
   
  }    
        
  
};

export const createRegistration = async (data: any) => {

    const reqData = JSON.stringify(data)

    const response = await api.post(
    "/accounts",
    reqData,
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );


  
  return response.data;
};

export const sendOpt = async (data: any) => {

    const reqData = JSON.stringify(data)

    const response = await axios.post(
    "https://rest.thefintalk.in:5002/otp/send-otp",
    reqData,
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
};

export const verifyOtp = async (data: any) => {

    const reqData = JSON.stringify(data)

    const response = await axios.post(
    "https://rest.thefintalk.in:5002/otp/verify-otp",
    reqData,
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
};