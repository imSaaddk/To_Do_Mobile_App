import { View, Text, Image, TextInput, StyleSheet } from 'react-native'
import React from 'react'

const RectangleFive = ({ value, setValue, errorEmail, setErrorEmail, placeholder = 'E-mail' }) => {

    return (
        <View style={[styles.container, errorEmail && styles.errorInput]}>
            <Image
                source={require("../assets/images/Envelope.png")}
                style={styles.image}
            />

            <TextInput
                placeholder={placeholder}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholderTextColor="#777"
                value={value}
                onChangeText={(text) => setValue(text)}
                onBlur={() => {
                    // When user leaves the field, if it is empty -> mark error
                    if ((value || '').trim() === '') setErrorEmail(true)
                }}
                style={styles.input}
            />

        </View>
    )
}

export default RectangleFive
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
        height: 14,
        width: 18,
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