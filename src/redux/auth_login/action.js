export const AUTH_LOGIN_REQUEST = 'AUTH_LOGIN_REQUEST'
export const AUTH_LOGIN_SUCCESS = 'AUTH_LOGIN_SUCCESS'
export const AUTH_LOGIN_FAILURE = 'AUTH_LOGIN_FAILURE'

export const authloginRequest = () => ({
    type: AUTH_LOGIN_REQUEST
})

export const authloginSuccess = (users) => ({
    type: _SUCCESS,
    payload: users
})

export const authLoginFailure = (error) => ({
    type: PRODUCTS_LIST_FAILURE,
    error
})

