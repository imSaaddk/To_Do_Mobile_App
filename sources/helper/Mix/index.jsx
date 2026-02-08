import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Todo from "../../screens/Todo"
import TaskDetail from "../../screens/TaskDetail"

const Stack = createNativeStackNavigator()

const index = () => {
  return (
    <Stack.Navigator
      initialRouteName="Todo"
      screenOptions={{
        headerShown: false
      }}
    >
        <Stack.Screen name="Todo" component={Todo} />
        <Stack.Screen name="TaskDetail" component={TaskDetail} />
    </Stack.Navigator>
  )
}

export default index