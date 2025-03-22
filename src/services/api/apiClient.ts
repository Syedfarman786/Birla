import axios from "axios";
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const API_SECRET_KEY = process.env.NEXT_PUBLIC_API_SECRET_KEY;

if(!BASE_URL){
    throw new Error ("API_BASE_URL is not defined in the .env file");
}

if (!API_SECRET_KEY) {
  throw new Error("API_SECRET_KEY is not defined in the .env file");
}

const apiClient = axios.create({
    baseURL : BASE_URL,
    headers : {
        "Content-Type" : "application/json",
    },
})

apiClient.interceptors.request.use(
    (config) => {
        config.headers['X-API-KEY'] = API_SECRET_KEY;
        return config;
    },
    (error) => {
        if(error.response){
            throw new Error (`HTTP error! status: ${error.response.status}`);
        }else if(error.request){
            throw new Error ("Network error: No response received")
        }else{
            throw new Error (`Error : ${error.message}`);
        }
    }
)

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if(error.response){
            throw new Error(`HTTP error! Status: ${error.response.status}, Message: ${error.response.data?.message || "Unknown error"}`)
        }else if(error.request){
            throw new Error ("Network error: No response received from server.")
        }else{
            throw new Error (`Error : ${error.message}`);
        }
    }
)

export default apiClient;