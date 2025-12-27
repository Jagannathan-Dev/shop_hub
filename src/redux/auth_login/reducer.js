export const AUTH_LOGIN_REQUEST = 'AUTH_LOGIN_REQUEST'
export const AUTH_LOGIN_SUCCESS = 'AUTH_LOGIN_SUCCESS'
export const AUTH_LOGIN_FAILURE = 'AUTH_LOGIN_FAILURE'

const initialState = {
    token: null,
    loading: false,
    error: null
}

const authLoginReducer = (state = initialState, action) => {
    switch (action.type) {
        case AUTH_LOGIN_REQUEST:
            return {
                ...state,
                loading: true,
                error: null
            }

        case AUTH_LOGIN_SUCCESS:
            return {
                ...state,
                loading: false,
                token: action.payload
            }

        case AUTH_LOGIN_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.error
            }

        default:
            return state
    }
}

export default authLoginReducer
