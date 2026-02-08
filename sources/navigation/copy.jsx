import { View, Text ,TouchableOpacity } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {getFocusedRouteNameFromRoute, useRoute} from '@react-navigation/native';
import HomePage from '../../components/HomePage'
import TodoListPage from "../../components/TodoListPage"
import Calendar from '../../components/Calendar'
import Settings from '../../components/Settings'


const Tab = createBottomTabNavigator();

const TabArr = [
    {
    route: "Home",
    label: "Home",
    icon: require("../../assets/images/Home.png"),
    component: HomePage,
  },
  {
    route: "Todo-List",
    label: "Todo-List",
    icon: require("../../assets/images/Todolist.png"),
    component: TodoListPage,
  },
  {
    route: "Calendar",
    label: "Calendar",
    icon: require("../../assets/images/Calendar.png"),
    component: Calendar,
  },
    {
    route: "Settings",
    label: "Settings",
    icon: require("../../assets/images/Settings.png"),
    component: Settings,
  },

];

const TabButton = (props) => {
  const {item, onPress, accessibilityState, index} = props;
  // const focused = accessibilityState.selected;
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={1}
      style={[
        {}
        // index == 1 && styles(theme).extraContainerstyles,
      ]}>
      <View
        style={[
          true && {}
        ]}>
        {/* <Image
          source={item?.icon}
          style={[
            styles(theme).tabBarIcons,
            focused && styles(theme).activeTabBarIcons,
          ]}
        /> */}
      </View>
      <Text
        style={[
          {}
        ]}>
        {item?.label}
      </Text>
    </TouchableOpacity>
  );
};

export const BottomTabs = () => {
  const route = useRoute();
  const getTabBarVisibility = () => {
    // Get the focused route name
    const routeName = getFocusedRouteNameFromRoute(route);
    // if (routeName === Routes.ADELBOT) {
    //   return 'none';
    // }
    // return 'flex';
  };
  return (
    <View style={{}}>
        <Tab.Navigator
          initialRouteName={"Home"}
          screenOptions={({route}) => ({
            headerShown: false,
            tabBarStyle: [
              {}              
            ],
          })}>
          {TabArr.map((item, index) => {
            return (
              <Tab.Screen
                key={index}
                name={item.route}
                component={item.component}
                options={{
                  tabBarShowLabel: false,
                  tabBarButton: props => (
                    <TabButton {...props} index={index} item={item} />
                  ),
                }}
              />
            );
          })}
        </Tab.Navigator>
    </View>
  );
};

const AppStack = createNativeStackNavigator();

const copy = () => {
  return (
    <NavigationContainer>
      <AppStack.Navigator
        screenOptions={{ headerShown: false }}
      >
        <AppStack.Screen name="BottomTabs" component={BottomTabs}  />
        {/* <AppStack.Screen name="Todo-List" component={TodoListPage} /> */}
        {/* <AppStack.Screen name="Calendar" component={Calendar} />
        <AppStack.Screen name="Settings" component={Settings} /> */}
      </AppStack.Navigator>
    </NavigationContainer>
  )
}

export default copy
