export const PRODUCTS_LIST_REQUEST = 'PRODUCTS_LIST_REQUEST'
export const PRODUCTS_LIST_SUCCESS = 'PRODUCTS_LIST_SUCCESS'
export const PRODUCTS_LIST_FAILURE = 'PRODUCTS_LIST_FAILURE'

export const productsRequest = () => ({
    type: PRODUCTS_LIST_REQUEST
})

export const productsSuccess = (users) => ({
    type: PRODUCTS_LIST_SUCCESS,
    payload: users
})

export const productsFailure = (error) => ({
    type: PRODUCTS_LIST_FAILURE,
    error
})

