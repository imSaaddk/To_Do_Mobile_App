import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'

const CalendarFooter = () => {
    return (
        <View style={styles.mainContainer}>

            <View style={styles.container}>
                <Text style={styles.text}>Set task for 23 january 2026</Text>

                <View style={styles.subContainer}>

                    <TextInput
                        placeholder="Task"
                        style={styles.input}
                    />

                    <TouchableOpacity style={styles.btn}>

                        <Text style={styles.btnText}>submit</Text>

                    </TouchableOpacity>

                </View>
            </View>

        </View>
    )
}

export default CalendarFooter
const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        marginVertical: 40
    },
    container: {
        justifyContent: "center",
        height: 97,
        width: 310,
        backgroundColor: "#fff",
        borderRadius: 10,
        marginHorizontal: 15
    },
    text: {
        fontFamily: "Poppins-Medium",
        fontSize: 14,
        marginHorizontal: 12,
        marginBottom: 5
    },
    subContainer: {
        flexDirection: "row",
        alignItems: "center"
    },
    input: {
        backgroundColor: "#05243E",
        height: 40,
        width: 220,
        borderRadius: 5,
        marginLeft: 12,
        paddingHorizontal: 20
    },
    btn: {
        height: 40,
        width: 50,
        backgroundColor: "#0EA5E9",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 5,
        marginLeft: 15
    },
    btnText: {
        fontFamily: "Poppins-Regular",
        fontSize: 12,
        color: "#FFF"
    }
})