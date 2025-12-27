import axios from 'axios'

const API_BASE_URL = 'https://fakestoreapi.com'

const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    }
})

axiosInstance.interceptors.response.use(
    response => response,
    error => {
        return Promise.reject(error)
    }
)

export default axiosInstance
