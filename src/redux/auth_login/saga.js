import { call, put, takeLatest } from 'redux-saga/effects'
import { getToken } from '../../constants/auth'
import { AUTH_LOGIN_REQUEST, authLoginFailure, authloginSuccess } from './action'

function* saga() {
    try {
        const response = yield call(getToken)
        yield put(authloginSuccess(response))
    } catch (error) {
        yield put(authLoginFailure(error.message))
    }
}

export default function* checkToken() {
    yield takeLatest(AUTH_LOGIN_REQUEST, saga)
}
