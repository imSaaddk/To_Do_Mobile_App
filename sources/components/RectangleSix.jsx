import { View, Text, Image, TextInput, StyleSheet } from 'react-native'
import React from 'react'

const RectangleSix = ({ value, setValue, errorPassword, setErrorPassword, placeholder = 'Password' }) => {

    return (
        <View style={[styles.container, errorPassword && styles.errorInput]}>
            <Image
                source={require("../assets/images/Lock.png")}
                style={styles.image}
            />

            <TextInput
                placeholder={placeholder}
                secureTextEntry={true}
                placeholderTextColor="#777"
                value={value}
                onChangeText={(text) => setValue(text)}
                onBlur={() => {
                    if ((value || '').trim() === '') setErrorPassword(true)
                }}
                style={styles.input}
            />
        </View>
    )
}

export default RectangleSix
const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        height: 42,
        width: 310,
        backgroundColor: "#fff",
        marginHorizontal: 25,
        borderRadius: 5,
        paddingHorizontal: 12,
        elevation: 3,
        marginTop: 50
    },
    image: {
        height: 20,
        width: 16,
        tintColor: "#333",
        marginRight: 12
    },
    input: {
        fontSize: 14,
        color: "#000",
        fontFamily: "Poppins-Regular",
        letterSpacing: 1,
        paddingBottom: 5,
        width: 260
    },
    errorInput: {
        // flexDirection: "row",
        // alignItems: "center",
        // height: 42,
        // width: 310,
        // backgroundColor: "#fff",
        // marginHorizontal: 25,
        // borderRadius: 5,
        // paddingHorizontal: 12,
        // elevation: 3,
        // marginTop: 50,
        borderColor: "red",
        borderWidth: 2
    }
})