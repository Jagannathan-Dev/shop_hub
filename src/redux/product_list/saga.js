import { call, put, takeLatest } from 'redux-saga/effects'
import {
    PRODUCTS_LIST_REQUEST
} from './reducer'
import { GET_PRODUCTS_LIST } from '../../services/api_res'
import {
    productsSuccess,
    productsFailure
} from './action'

function* productsListSaga() {
    try {
        const response = yield call(GET_PRODUCTS_LIST)
        yield put(productsSuccess(response))
    } catch (error) {
        yield put(productsFailure(error.message))
    }
}

export default function* productsSaga() {
    yield takeLatest(PRODUCTS_LIST_REQUEST, productsListSaga)
}
