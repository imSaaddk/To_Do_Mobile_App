import { View, Text, Modal, Image, StyleSheet } from 'react-native'
import React from 'react'

const RectangleNine = () => {
    return (
        <Modal>
            <View style={styles.container}>

                <View style={styles.modalBox}>
                    <Image
                        source={require("../assets/images/Checkmark2.png")}  // put a green check icon here
                        style={styles.icon}
                    />


                    <Text style={styles.title}>Your account has been created successfully</Text>
                    <Text style={styles.subTitle}>
                        You gonna receive a verification code in your email
                    </Text>



                </View>

            </View>
        </Modal>
    )
}

export default RectangleNine
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#000"
    },
    modalBox: {
        justifyContent: "center",
        alignItems: "center",
        height: 227,
        width: 352,
        backgroundColor: "#fff",
        borderRadius: 10
    },
    icon: {
        height: 100,
        width: 100,
        justifyContent: "center",
        textAlign: "center",
        marginBottom: 20
    },
    title: {
        fontFamily: "Inter-Regular",
        fontSize: 12,
        height: 30,
        width: 214,
        marginBottom: 20,
        textAlign: "center",
    },
    subTitle: {
        textAlign: "center",
        fontFamily: "Inter-Regular",
        fontSize: 12,
        height: 22,
        width: 319,
        textAlign: "center"
    }
})