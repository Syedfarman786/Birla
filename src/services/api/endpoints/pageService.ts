import { AxiosResponse } from "axios";
import apiClient from "../apiClient";

export const PageService = {
    getPageContent : async <T>(slug : string): Promise <T> => {
        const response : AxiosResponse<T> = await apiClient.get(`${slug}`);
        return response.data;
    },
    postPageContent : async<T>(url : string, data : object) : Promise <T> => {
        const response : AxiosResponse<T> = await apiClient.post(url,data)
        return response.data;
    }
}