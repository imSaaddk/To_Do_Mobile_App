import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native'
import React from 'react'

const CalendarHeader = () => {
    return (
        <View style={styles.container}>
            {/* <TouchableOpacity style={styles.btn}>
                <Image
                    source={require("../assets/images/AngleLeft.png")}
                    style={styles.image}
                />
            </TouchableOpacity> */}

            <View style={styles.subContainer}>
                <Text style={styles.text}>Manage Your Time</Text>
            </View>
        </View>
    )
}

export default CalendarHeader

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 25
    },
    // btn: {
    //     height: 30,
    //     width: 30,
    //     backgroundColor: "#FFF",
    //     borderRadius: 50,
    //     justifyContent: "center",
    //     alignItems: "center",
    //     marginHorizontal: 25,
    // },
    image: {
        height: 16,
        width: 11.83
    },
    subContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    text: {
        fontFamily: "Poppins-Medium",
        fontSize: 18,
        color: "#fff",
        paddingTop: 4
    }
})