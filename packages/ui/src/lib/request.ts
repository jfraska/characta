import axios, { AxiosError, InternalAxiosRequestConfig } from "axios"
import { logError } from "./logger"

// Axios instance
const REQUEST = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  timeout:  60 * 1000, // ms request timeout
  withCredentials: true,
})

// Request Interceptor
REQUEST.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
   
    return config
  },
  (error) => Promise.reject(error)
)

// Response Interceptor
REQUEST.interceptors.response.use(
  (response) => {
    
    return response.data
  },
  (error: AxiosError) => {

    if (error.response) {
      switch (error.response.status) {
        case 401:
          logError("Unauthorized", error.response.data);
          break;
        case 403:
          logError("Forbidden", error.response.data);
          break;
        case 500:
          logError("Server error", error.response.data);
          break;
        default:
          logError("Unhandled error", error.response.data);
      }
    } else if (error.request) {
      logError("No response from server", error.request);
    } else {
      logError("Request setup error", error.message);
    }

    return Promise.reject(error)
  }
)

export default REQUEST