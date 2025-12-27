import React from 'react'
import { Provider } from 'react-redux'
import store from './src/redux/store'
import UserLogin from "./src/screens/user_login/user_login"

import ScreenIndex from "./src/routers/index.jsx"
import ProductList from './src/screens/products/product_list.jsx'

export default function App() {
  return (
    <Provider store={store}>
      <ScreenIndex />
    </Provider>
  )
}
