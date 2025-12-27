import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../../styles/styles";
import { Alert, Keyboard, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signInWithPhoneNumber } from '@react-native-firebase/auth';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useDispatch } from "react-redux";
import { authloginRequest } from "../../redux/auth_login/action";

const UserLogin = () => {

    const dispatch = useDispatch();

    const [inputs, setInputs] = useState({
        email: '',
        password: ''
    })
    const [errors, setErrors] = useState({
        email: '',
        password: ''
    })

    const handleValidateLogin = () => {
        let valid = true
        Keyboard.dismiss()
        if (!inputs.email) {
            handeleError('Please enter email address', 'email')
            valid = false
        } else if (!inputs.email.match(/\S+@\S+\.\S+/)) {
            handeleError('Please enter valid email address', 'email')
            valid = false
        }
        if (!inputs.password) {
            handeleError('Please enter password', 'password')
            valid = false
        }
        if (valid) {
            handleLogin()
        }
    }

    const handleLogin = async () => {
        try {
            const auth = getAuth()
            const user = await signInWithEmailAndPassword(
                auth,
                inputs.email,
                inputs.password
            )

            Alert.alert('Login Successful')
            await AsyncStorage.setItem('userData', JSON.stringify(user))
            dispatch(authloginRequest())
        } catch (error) {
            Alert.alert('Login Failed', error.message)
        }
    }


    const handleChangeInput = (name, value) => {
        setInputs((prev) => ({ ...prev, [name]: value }))
        handeleError('', name)
    }

    const handeleError = (errorMessage, inputName) => {
        setErrors((prev) => ({ ...prev, [inputName]: errorMessage }))
    }

    return (
        <SafeAreaView style={[styles.container,]}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, backgroundColor: '#b3d9ff', }}>
                <View style={{ flex: 1 }}>
                    <View style={{ padding: 20, marginTop: 40 }}>
                        <View>
                            <Text style={styles.welcomeText}>Welcome{'\n'}<Text style={[styles.welcomeText, { fontWeight: '400' }]}>Back</Text></Text>
                        </View>
                    </View>
                    <View style={{ flex: 1, backgroundColor: '#fff', marginTop: 20, borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 20, justifyContent: 'space-evenly' }}>
                        <View>
                            <View>
                                <TextInput
                                    value={inputs.email}
                                    placeholder="Email"
                                    style={styles.inputStyle}
                                    onChangeText={(t) => handleChangeInput('email', t)}
                                    onFocus={() => handeleError('', 'email')}
                                />
                                {errors.email && <Text style={styles.errorTxt}>{errors.email}</Text>}
                            </View>
                            <View style={{ marginTop: 10 }}>
                                <TextInput
                                    value={inputs.password}
                                    placeholder="Password"
                                    secureTextEntry={true}
                                    style={styles.inputStyle}
                                    onFocus={() => handeleError('', 'password')}
                                    onChangeText={(t) => handleChangeInput('password', t)}
                                />
                                {errors.password && <Text style={styles.errorTxt}>{errors.password}</Text>}
                            </View>
                        </View>
                        <View>
                            <Pressable onPress={handleValidateLogin}>
                                <View style={[styles.customButton, { marginTop: 20 }]}>
                                    <Text style={styles.loginButtonText}>Login</Text>
                                </View>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>)
}

export default UserLogin;