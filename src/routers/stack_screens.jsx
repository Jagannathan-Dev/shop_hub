
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductList from '../screens/products/product_list';
import AddtocardList from '../screens/products/add_to_card';
import UserLogin from '../screens/user_login/user_login';
import { useState } from 'react';
import { onAuthStateChanged } from '@react-native-firebase/auth';


const Stack = createNativeStackNavigator();

export default function StackScreens() {

    return <Stack.Navigator initialRouteName="productlist" screenOptions={{ header: () => false }}>
        <Stack.Screen name="productlist" component={ProductList} />
        <Stack.Screen name="addtocard" component={AddtocardList} />
        <Stack.Screen name="userlogin" component={UserLogin} />
    </Stack.Navigator>
}