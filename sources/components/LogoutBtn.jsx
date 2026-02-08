import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useNavigation } from '@react-navigation/native'

const LogoutBtn = () => {

    const navigation = useNavigation();

    const handleLogout = async () => {
        try {

            await AsyncStorage.removeItem("token");
            await AsyncStorage.removeItem("user");

            navigation.reset({
                index: 0,
                routes: [{ name: "SignIn" }],
            })

        } catch (error) {
            Alert.alert("Error", "Failed to logout")
        }
    }
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.btn} onPress={handleLogout}>
                <Image
                    source={require("../assets/images/VectorLogin.png")}
                    resizeMode="cover"
                    style={styles.image}
                />
                <Text style={styles.text}>Logout</Text>
            </TouchableOpacity>
        </View>
    )
}

export default LogoutBtn

const styles = StyleSheet.create({
    container: {
        justifyContent: "center",
        alignItems: "center"
    },
    btn: {
        flexDirection: "row",
        height: 42,
        width: 226,
        backgroundColor: "#fff",
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 100
    },
    image: {
        height: 20.54,
        width: 24.64,
        color: "#dc4343",
        marginRight: 10
    },
    text: {
        fontFamily: "Poppins-Regular",
        fontSize: 16,
        height: 27,
        width: 71,
        color: "#dc4343",
        letterSpacing: 2
    }
})