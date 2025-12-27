import { NavigationContainer } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import StackScreens from "./stack_screens";
import { getAuth, onAuthStateChanged } from "@react-native-firebase/auth";
import UserLogin from "../screens/user_login/user_login";
import { Alert } from "react-native";
import { useSelector } from "react-redux";

const ScreenIndex = () => {

    const { token } = useSelector(state => state.token);



    return <NavigationContainer>
        {
            token ? <UserLogin /> : <StackScreens />
        }
    </NavigationContainer>;
}

export default ScreenIndex;