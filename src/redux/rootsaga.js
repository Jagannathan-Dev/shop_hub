import { all } from 'redux-saga/effects'
import productsSaga from './product_list/saga'
import checkToken from './auth_login/saga'

export default function* rootSaga() {
  yield all([
    productsSaga(),
    checkToken()
  ])
}
