import AsyncStorage from "@react-native-async-storage/async-storage";

export const getToken = async () => {
    try {
        const token = await AsyncStorage.getItem('userToken');
        if (token === null) {
            return null;
        }
        return true;
    } catch (error) {
        return null;
    }
};