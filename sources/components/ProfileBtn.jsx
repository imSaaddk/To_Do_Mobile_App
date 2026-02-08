import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'

const ProfileBtn = () => {

    const navigation = useNavigation();

  return (
    <View style={styles.container}>
        <TouchableOpacity style={styles.btnOne} onPress={() => navigation.navigate("Profile")}>
            <Image 
                source={require("../assets/images/Usercircle.png")}
                resizeMode="cover"
                style={{
                    height: 24.64,
                    width: 24.64,
                    
                }}
            />
            <Text style={{ fontFamily: "Poppins-Regular", fontSize: 18, color: "#fff", height: 23, width: 93, marginLeft: 20, letterSpacing: 1 }}>Profile</Text>
            <Image 
                source={require("../assets/images/ArrowVector.png")}
                resizeMode="cover"
                style={{
                    height: 15.43,
                    width: 9,
                    color: "#86DAED",
                    alignItems: "center",
                    marginLeft: 170
                }}
            />
        </TouchableOpacity>

        <View style={{ height: 0, width: 411, borderBottomWidth: 1, opacity: 0.75, borderBottomColor: "#d9d9d9", borderStyle: "solid" }}>

        </View>

        <TouchableOpacity style={styles.btnTwo}>
            <Image 
                source={require("../assets/images/Comment.png")}
                resizeMode="cover"
                style={{
                    height: 21.12,
                    width: 24.64,
                    
                }}
            />
            <Text style={{ fontFamily: "Poppins-Regular", fontSize: 16, color: "#fff", height: 23, width: 93, marginLeft: 20, letterSpacing: 2, height: 27, width: 138 }}>Conversations</Text>
            <Image 
                source={require("../assets/images/ArrowVector.png")}
                resizeMode="cover"
                style={{
                    height: 15.43,
                    width: 9,
                    color: "#86DAED",
                    alignItems: "center",
                    marginLeft: 125
                }}
            />
        </TouchableOpacity>

        <View style={{ height: 0, width: 411, borderBottomWidth: 1, opacity: 0.75, borderBottomColor: "#d9d9d9", borderStyle: "solid" }}>

        </View>

        <TouchableOpacity style={styles.btnThree}>
            <Image 
                source={require("../assets/images/ProjectManagement.png")}
                resizeMode="cover"
                style={{
                    height: 21.12,
                    width: 24.64,
                    
                }}
            />
            <Text style={{ fontFamily: "Poppins-Regular", fontSize: 16, color: "#fff", height: 27, width: 138, marginLeft: 20, letterSpacing: 2 }}>Projects</Text>
            <Image 
                source={require("../assets/images/ArrowVector.png")}
                resizeMode="cover"
                style={{
                    height: 15.43,
                    width: 9,
                    color: "#86DAED",
                    alignItems: "center",
                    marginLeft: 125
                }}
            />
        </TouchableOpacity>

        <View style={{ height: 0, width: 411, borderBottomWidth: 1, opacity: 0.75, borderBottomColor: "#d9d9d9", borderStyle: "solid" }}>

        </View>

        <TouchableOpacity style={styles.btnFour}>
            <Image 
                source={require("../assets/images/Analyze.png")}
                resizeMode="cover"
                style={{
                    height: 33,
                    width: 26,
                    
                }}
            />
            <Text style={{ fontFamily: "Poppins-Regular", fontSize: 16, color: "#fff", height: 27, width: 194.6, marginLeft: 20, letterSpacing: 2 }}>Term and policies</Text>
            <Image 
                source={require("../assets/images/ArrowVector.png")}
                resizeMode="cover"
                style={{
                    height: 15.43,
                    width: 9,
                    color: "#86DAED",
                    alignItems: "center",
                    marginLeft: 68
                }}
            />
        </TouchableOpacity>

        <View style={{ height: 0, width: 411, borderBottomWidth: 1, opacity: 0.75, borderBottomColor: "#d9d9d9", borderStyle: "solid" }}>

        </View>
        

    </View>
  )
}

export default ProfileBtn


const styles = StyleSheet.create({
    container: {
        justifyContent: "flex-start",
        alignItems: "flex-start",
        height: 265,
        width: 411,
        marginTop: 50
    },
    btnOne: {
        justifyContent: "flex-start",
        alignItems: "center",
        flexDirection: "row",
        marginHorizontal: 20,
        marginVertical: 20,
    },
    btnTwo: {
        justifyContent: "flex-start",
        alignItems: "center",
        flexDirection: "row",
        marginHorizontal: 20,
        marginVertical: 20
    },
    btnThree: {
        justifyContent: "flex-start",
        alignItems: "center",
        flexDirection: "row",
        marginHorizontal: 20,
        marginVertical: 20
    },
    btnFour: {
        justifyContent: "flex-start",
        alignItems: "center",
        flexDirection: "row",
        marginHorizontal: 20,
        marginVertical: 20
    }
})