import { Image } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Home from '../../screens/Home'
import Mix from "../../helper/Mix"
import Calendar from '../../screens/Calender'
import Settings from '../../screens/Settings'


const Tab = createBottomTabNavigator();

const index = () => {
  return (

    <Tab.Navigator
      screenOptions={{
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
        headerShown: false,
        tabBarStyle: {
          position: "absolute",
          bottom: 15,
          marginHorizontal: 20,
          backgroundColor: "transparent",
          borderTopWidth: 0,
          elevation: 0,
          shadowColor: "transparent"
        }
      }}
    >
      <Tab.Screen name="Home" component={Home} options={{
        tabBarIcon: ({ focused }) => (
          <Image
            source={require("../../assets/images/Home.png")}
            resizeMode="cover"
            style={{
              height: 30,
              width: 33,
              tintColor: focused ? "#63D9F3" : "#fff"
            }}
          />

        ),
      }} />
      <Tab.Screen name="Mix" component={Mix} options={{
        tabBarIcon: ({ focused }) => (
          <Image
            source={require("../../assets/images/Todolist.png")}
            resizeMode="cover"
            style={{
              height: 30,
              width: 33,
              tintColor: focused ? "#63D9F3" : "#fff"
            }}
          />
        ),
      }} />
      <Tab.Screen name="Calendar" component={Calendar} options={{
        tabBarIcon: ({ focused }) => (
          <Image
            source={require("../../assets/images/Calendar.png")}
            resizeMode="cover"
            style={{
              height: 30,
              width: 33,
              tintColor: focused ? "#63D9F3" : "#fff"
            }}
          />
        ),
      }} />
      <Tab.Screen name="Settings" component={Settings} options={{
        tabBarIcon: ({ focused }) => (
          <Image
            source={require("../../assets/images/Settings.png")}
            resizeMode="cover"
            style={{
              height: 30,
              width: 33,
              tintColor: focused ? "#63D9F3" : "#fff"
            }}
          />
        ),
      }} />
    </Tab.Navigator>

  )
}

export default index