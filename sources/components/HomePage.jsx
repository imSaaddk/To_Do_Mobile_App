import { StyleSheet, View } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient'
import HeaderHomeScreen from './HeaderHomeScreen'
import TitlesOfHomeScreenTexts from './TitlesOfHomeScreenTexts'
import RectangleTaskWithoutMark from './RectangleTaskWithoutMark'
import RectangleTwentyThree from './RectangleTwentyThree'

const HomePage = () => {
  return (
    <LinearGradient colors={["#1253AA", "#05243E"]} style={{ height: "100%" }}>
      <View style={styles.container}>

        <HeaderHomeScreen />

        <TitlesOfHomeScreenTexts isIncomplete />

        <RectangleTaskWithoutMark />

        <TitlesOfHomeScreenTexts isInprogress />

        <RectangleTaskWithoutMark />

        <RectangleTaskWithoutMark />

        <TitlesOfHomeScreenTexts isCompleted />

        <RectangleTwentyThree />

        <RectangleTwentyThree />
      </View>
    </LinearGradient>
  )
}

export default HomePage
const styles = StyleSheet.create({
  container: {
    justifyContent: "flex-start",
    alignItems: "center"
  }
})