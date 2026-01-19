import api from "./api";

interface ApiResponse<T> {
  data: T | null;
  error: string | null;
}

export async function apiCall(
  endpoint: string,
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
  body?: any,
  config?: any
) {
  try {
    const axiosConfig = {
      method,
      url: endpoint,
      data: body,
      ...config,
    };

    const response = await api(axiosConfig);
    
    return {
      data: response.data,
      error: null,
    };
  } catch (error: any) {    
    if (error.response) {
      return {
        data: null,
        error: error.response.data?.message || error.response.statusText || 'Server error',
      };
    } else if (error.request) {

      return {
        data: null,
        error: 'No response from server',
      };
    } else {
      return {
        data: null,
        error: error.message || 'Unexpected error',
      };
    }
  }
}

