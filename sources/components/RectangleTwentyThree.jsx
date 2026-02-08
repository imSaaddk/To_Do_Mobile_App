import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native'
import React from 'react'


const formatDateOnly = (isoDate) => {
    if (!isoDate) return ""
    return isoDate.split("T")[0]
}

const RectangleTwentyThree = ({ task, onPress }) => {

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.btn} onPress={onPress}>

                <Image
                    source={require("../assets/images/Checkmarkvector.png")}
                    style={styles.ctimage}
                />

                <View style={styles.textContainer}>
                    <Text style={styles.text}>{task.task}</Text>
                    <Text style={styles.textTwo}>
                        {formatDateOnly(task.date)} | {task.time}
                    </Text>
                </View>

                <Image
                    source={require("../assets/images/ArrowVector.png")}
                    style={styles.aimage}
                />
            </TouchableOpacity>
        </View>
    )
}

export default RectangleTwentyThree

const styles = StyleSheet.create({
    container: {
        justifyContent: "flex-start",
        marginTop: 16
    },
    btn: {
        backgroundColor: "#FFFFFF",
        height: 64,
        width: 300,
        borderRadius: 8,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 14,
        elevation: 2 // Android shadow
    },
    ctimage: {
        height: 20,
        width: 21.34
    },
    textContainer: {
        marginLeft: 12,
        marginRight: 94
    },
    text: {
        fontFamily: "Poppins-Medium",
        fontSize: 14,
        color: "#000",
        fontWeight: "bold",
        letterSpacing: 0.5
    },
    textTwo: {
        fontFamily: "Poppins-Regular",
        fontSize: 12,
        color: "#555",
        fontWeight: "bold",
        marginTop: 2
    },
    aimage: {
        height: 16,
        width: 10.97,
        marginRight: 12
    }
})