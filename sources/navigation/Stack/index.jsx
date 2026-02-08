import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import your screens (create empty files for now)
import SignIn from "../../screens/SignIn"
import SignUp from '../../screens/SignUp'
import TaskDetail from '../../screens/TaskDetail'
import EditTask from '../../screens/EditTask'
import BottomTab from '../BottomTab';
import AuthCheckScreen from '../../screens/AuthCheckScreen'
import Profile from '../../screens/Profile'

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="AuthCheck"
        screenOptions={{
          headerShown: false, // hides header for a clean UI
        }}
      >
        <Stack.Screen name="AuthCheck" component={AuthCheckScreen} />
        <Stack.Screen name="SignIn" component={SignIn} />
        <Stack.Screen name="SignUp" component={SignUp} />
        <Stack.Screen name="TaskDetail" component={TaskDetail} />
        <Stack.Screen name="EditTask" component={EditTask} />
        <Stack.Screen name="BottomTab" component={BottomTab} />
        <Stack.Screen name="Profile" component={Profile} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}