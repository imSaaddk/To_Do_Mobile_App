import { View, Text, Image, TextInput, StyleSheet } from 'react-native'
import React from 'react'

const RectangleFour = ({ placeholder, value, setValue, errorFullName, setErrorFullName, }) => {
    return (
        <View style={[styles.container, errorFullName && styles.errorInput]}>
            <Image
                source={require("../assets/images/Vector.png")}
                style={styles.image}
            />

            <TextInput
                placeholder={placeholder}
                keyboardType="email-address"
                placeholderTextColor="#777"
                value={value}
                onChangeText={(text) => setValue(text)}
                style={styles.input}
                onBlur={() => {
                    if ((value || '').trim() === '') setErrorFullName(true)
                }}
            />
        </View>
    )
}

export default RectangleFour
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
        elevation: 3
    },
    image: {
        height: 21,
        width: 18,
        tintColor: "#333",
        marginRight: 12
    },
    input: {
        fontSize: 14,
        color: "#000",
        fontFamily: "Poppins-Regular",
        letterSpacing: 1,
        width: 260,
        paddingBottom: 5
    },
    errorInput: {
        borderColor: "red",
        borderWidth: 2
    }
})