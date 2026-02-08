import { View, Text, KeyboardAvoidingView, TouchableWithoutFeedback, ScrollView, Keyboard } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient'
import CalendarHeader from '../../components/CalendarHeader'
import CalendarFooter from '../../components/CalendarFooter'
import { Calendar } from 'react-native-calendars'

const index = () => {
  return (
    <LinearGradient colors={["#1253AA", "#05243E"]} style={{ height: "100%" }}>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 8}
        style={{ flex: 1 }}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps="handled"
          >
            <View>

              <CalendarHeader />

              <Calendar
                style={{
                  height: 330,
                  width: 310,
                  marginHorizontal: 25,
                  marginTop: 50,
                  borderRadius: 10,
                  shadowColor: "#000",
                  shadowOffset: { width: 2, height: 2 },
                  shadowOpacity: 0.75,
                  shadowRadius: 12,
                  elevation: 6
                }}
                theme={{
                  calendarBackground: "#17A1FA"
                }}
              />

              {/* <CalendarFooter /> */}

            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>

    </LinearGradient>
  )
}

export default index