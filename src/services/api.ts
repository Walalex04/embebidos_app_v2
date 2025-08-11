import { ApiResponse } from "../types/apiResponse";

export async function apiGET<T>(endpoint:string, ip:string) : Promise<ApiResponse<T>>{

    let API_BASE_URL = `http://${ip}`;
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`);
        if (!response.ok) {
            return { data: null, error: `Error ${response.status}` };
        }
        const data = (await response.json()) as T;
        return { data };
    } catch (error) {
        return { data: null, error: (error as Error).message };
    }
}