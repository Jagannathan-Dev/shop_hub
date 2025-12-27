import { Dimensions, StyleSheet } from 'react-native'

const { width, height } = Dimensions.get('window')

const colors = {
    primary: '#3498db',
    secondary: '#2ecc71',
    accent: '#e74c3c',
    white: '#ffffff',
    black: '#000000',
    gray: '#7f8c8d',
    lightGray: '#ecf0f1',
    darkGray: '#34495e',
}

const fonts = {
    regular: 'Montserrat-Regular',
    bold: 'Montserrat-Bold',
    italic: 'Montserrat-Italic',
    medium: 'Montserrat-Medium',
    semibold: 'Montserrat-SemiBold',
}

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },

    errorTxt: { color: 'red', fontSize: 12, marginTop: 1 },
    headerIcon: {
        width: 25,
        height: 25,
        resizeMode: 'contain',
        borderRadius: 100
    },
    headerTxt: {
        fontSize: 24,
        color: '#333',
        fontWeight: 'bold',
    },

    //Custom Text Styles
    customText: {
        fontSize: 16,
        color: '#333',
        fontFamily: fonts.bold
    },

    //Custom Button Styles
    customButton: {
        padding: 10,
        backgroundColor: '#3498db',
        borderRadius: 5,
        alignItems: 'center',
    },

    //Login Screen Styles
    welcomeText: {
        fontSize: width * 0.08,
        color: '#333',
        fontWeight: 'bold'
    },

    loginInptut: {
        flex: 1,
        backgroundColor: '#fff',
        marginTop: 20,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        padding: 20,
        justifyContent: 'center'
    },

    inputStyle: {
        backgroundColor: '#ffffff',
        padding: 10,
        borderRadius: 5,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#ccc',
    },
    loginButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },

    //Product List Styles
    productlistCard: {
        backgroundColor: '#fff',
        elevation: 2,
        marginHorizontal: 10,
        marginVertical: 5,
        borderRadius: 10,
        padding: 10,
        width: width * 0.4,
        height: width * 0.6,
    },

});