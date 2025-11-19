import { createStackNavigator } from '@react-navigation/stack';
import WelcomeScreen from './../Screen/WelcomeScreen';
import React, { useEffect, useState } from 'react';
import Signup from './../Screen/Signup';
import Login from './../Screen/Login';
import TabNavigate from './Tab_Navigation';
import ScheduleAppointment from './../Screen/AppoinmentSchedual';
import HelpSupport from './../Screen/FaqandHelps';
import AppointmentConfirmed from './../Screen/AppoinmentConfirmation';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Stack = createStackNavigator();

function MyStack() {
  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const user = await AsyncStorage.getItem('user');
        if (user) {
          setInitialRoute('Home');
        } else {
          setInitialRoute('Medical Management System');
        }
      } catch (error) {
        console.log(error);
        setInitialRoute('Medical Management System');
      }
    };
    checkLogin();
  }, []);

  if (!initialRoute) {
    return null;
  }

  return (
    <Stack.Navigator
      initialRouteName={initialRoute}
      screenOptions={{
        headerStyle: {
          backgroundColor: '#006A71',
          height: 60,
          shadowColor: '#000',
          shadowOpacity: 0.25,
          shadowRadius: 10,
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
        },
        headerTitleStyle: {
          fontSize: 20,
          fontWeight: '700',
          color: '#fff',
        },
        headerTintColor: '#fff',
        headerTitleAlign: 'center',
      }}
    >
      <Stack.Screen
        name="Medical Management System"
        component={WelcomeScreen}
      />
      <Stack.Screen name="Signup" component={Signup} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen
        name="Home"
        component={TabNavigate}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ScheduleAppointment"
        component={ScheduleAppointment}
      />
      <Stack.Screen name="HelpSupport" component={HelpSupport} />
      <Stack.Screen
        name="AppointmentConfirmed"
        component={AppointmentConfirmed}
      />
    </Stack.Navigator>
  );
}

export default MyStack;
