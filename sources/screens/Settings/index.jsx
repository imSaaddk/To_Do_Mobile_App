import { View, Text } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient'
import SettingScreenHeader from '../../components/SettingScreenHeader'
import ProfileBtn from '../../components/ProfileBtn'
import LogoutBtn from '../../components/LogoutBtn'

const index = () => {
  return (
    <LinearGradient colors={["#1253AA", "#05243E"]} style={{ height: "100%" }}>

      <View>

        <SettingScreenHeader />

        <ProfileBtn />

        <LogoutBtn />

      </View>

    </LinearGradient>
  )
}

export default index