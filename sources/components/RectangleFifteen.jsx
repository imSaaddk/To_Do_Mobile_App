import { View, Text, TextInput, Image, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'

const RectangleFifteen = ({ searchText, setSearchText }) => {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search by task title"
        style={styles.input}
        value={searchText}
        onChangeText={setSearchText}
      />

      <TouchableOpacity style={{
        marginBottom: 20
      }}>
        <Image
          source={require("../assets/images/Search.png")}
          resizeMode="cover"
          style={styles.image}
        />
      </TouchableOpacity>

    </View>
  )
}

export default RectangleFifteen
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    height: 42,
    width: 310,
    backgroundColor: "#102D53",
    marginHorizontal: 25,
    marginTop: 40,
    borderRadius: 10,
    borderColor: "#000",
    borderWidth: 1
  },
  input: {
    fontFamily: "Poppins-Medium",
    fontSize: 12,
    letterSpacing: 2,
    color: "#fff",
    width: 230,
    marginLeft: 12,
    marginRight: 75,
    opacity: 0.7
  },
  image: {
    position: "absolute",
    height: 17,
    width: 17.1,
    marginHorizontal: 20,
    marginRight: 20,
    right: 5,
    opacity: 0.7
  }
})