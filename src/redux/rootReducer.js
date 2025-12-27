import { combineReducers } from 'redux'
import productsReducer from './product_list/reducer'
import authLoginReducer from './auth_login/reducer'

const rootReducer = combineReducers({
    products: productsReducer,
    token: authLoginReducer
})

export default rootReducer
