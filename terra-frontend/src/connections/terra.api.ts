import axios from "axios"

export const OpenStreetMapApi = axios.create({
    baseURL: import.meta.env.VITE_OPEN_MAP_API_URL,
    headers: {
        Authorization: import.meta.env.VITE_TOKEN_OPEN_MAP_API
    }
})

export const TerraAppApi = axios.create({
    baseURL: import.meta.env.VITE_TERRA_APP_API,
    headers: {
        Authorization: import.meta.env.VITE_TERRA_TOKEN
    }
})