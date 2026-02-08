import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'

const HeaderHomeScreen = ({ user }) => {

    const imageUrl = user?.profileImage
        ? `https://todomobileappbackend-production-777f.up.railway.app${user.profileImage}?t=${Date.now()}`
        : null;


    return (
        <View style={styles.conatiner}>
            <Image
                source={
                    imageUrl
                        ? { uri: imageUrl }
                        : require("../assets/images/User.jpg")
                }
                style={styles.mainImage}
                resizeMode="cover"
            />

            <View style={styles.textContainer}>
                <Text style={styles.textName}>{user?.fullName || "Loading..."}</Text>
                <Text style={styles.textEmail}>{user?.email || ""}</Text>
            </View>
        </View>
    );
};


export default HeaderHomeScreen
const styles = StyleSheet.create({
    conatiner: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 25
    },
    textContainer: {
        justifyContent: "center",
        marginRight: 10
    },
    textName: {
        fontFamily: "Poppins-SemiBold",
        fontSize: 18,
        letterSpacing: 1,
        color: "#fff",
    },
    textEmail: {
        fontFamily: "Poppins-Medium",
        fontSize: 14,
        letterSpacing: 1,
        color: "#fff"
    },
    mainImage: {
        height: 50,
        width: 52,
        borderRadius: 50,
        marginRight: 10
    },
    bellImage: {
        height: 30,
        width: 31
    }
})