import { View, Text, TextInput, StyleSheet } from 'react-native'
import React from 'react'

const FullNameInputForProfile = ({
    placeholder,
    value,
    onChangeText,
    keyboardType,
    editable
}) => {
  return (
    <View style={styles.container}>
      <TextInput 
        placeholder={placeholder}
        style={styles.textInput}
        placeholderTextColor="#999"
        value={value}
        onChangeText={onChangeText}
        editable={editable}
        keyboardType={keyboardType}
      />
    </View>
  )
}

export default FullNameInputForProfile

const styles = StyleSheet.create({
    container: {
        justifyContent: "center",
        alignItems: "center"
    },
    textInput: {
        height: 50,
        width: 310,
        backgroundColor: "#fff",
        color: "#000",
        borderRadius: 10,
        // marginHorizontal: 12,
        marginTop: 50,
        paddingHorizontal: 20,
        letterSpacing: 1
    }
})