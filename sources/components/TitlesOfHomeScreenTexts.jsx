import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

const TitlesOfHomeScreenTexts = ({

  isIncomplete = false,
  isInprogress = false,
  isCompleted = false

}) => {

  let label = "";
  if (isIncomplete) label = "Incomplete Tasks";
  else if (isInprogress) label = "Inprogress Tasks";
  else if (isCompleted) label = "Completed Tasks";

  return (
    <View>
      <Text style={styles.text}>{label}</Text>
    </View>
  )
}

export default TitlesOfHomeScreenTexts

const styles = StyleSheet.create({
  container: {
    // justifyContent: "flex-start",
    // alignItems: "flex-start"
  },
  text: {
    fontFamily: "Poppins-Medium",
    fontSize: 14,
    color: "#fff",
    letterSpacing: 2,
    height: 24,
    width: 169,
    marginTop: 25,
    marginRight: 130
  }
})