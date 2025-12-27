import axiosInstance from "./api_auth"

export const GET_PRODUCTS_LIST = async () => {
    try {
        const res = await axiosInstance.get('/products/')
        return res.data
    } catch (error) {
        throw error
    }
}