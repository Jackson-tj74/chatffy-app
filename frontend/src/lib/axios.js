import axios from "axios"


export const axiosInstance = axios.create({
    baseURL:import.meta.env.MODE === "development" ? "http://locathost:5000/api/v1" :"/api",
    withCredentials:true,
})