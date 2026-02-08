import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'

const AlreadyAccountText = ({handleLogin}) => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>
                Already have an account?{' '}
                <TouchableOpacity onPress={handleLogin}>
                    <Text style={styles.btnText}>sign in</Text>
                </TouchableOpacity>
            </Text>

        </View>
    )
}

export default AlreadyAccountText

const styles = StyleSheet.create({
    container: {
        justifyContent: "center",
        alignItems: "center",
        marginRight: 17.5
    },
    text: {
        fontFamily: "Poppins-Medium",
        fontSize: 14,
        height: 31,
        width: 283,
        color: "#fff",
        letterSpacing: 1,
        marginLeft: 35,
        marginTop: 5
    },
    btnText: {
        fontFamily: "Poppins-Medium",
        fontSize: 14,
        color: "#63d9f3",
        letterSpacing: 1,
        paddingTop: 14
    }
})