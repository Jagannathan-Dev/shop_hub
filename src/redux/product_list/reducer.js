
export const PRODUCTS_LIST_REQUEST = 'PRODUCTS_LIST_REQUEST'
export const PRODUCTS_LIST_SUCCESS = 'PRODUCTS_LIST_SUCCESS'
export const PRODUCTS_LIST_FAILURE = 'PRODUCTS_LIST_FAILURE'

const initialState = {
    products: [],
    loading: false,
    error: null
}

const productsReducer = (state = initialState, action) => {
    switch (action.type) {
        case PRODUCTS_LIST_REQUEST:
            return {
                ...state,
                loading: true,
                error: null
            }

        case PRODUCTS_LIST_SUCCESS:
            return {
                ...state,
                loading: false,
                products: action.payload
            }

        case PRODUCTS_LIST_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.error
            }

        default:
            return state
    }
}

export default productsReducer
