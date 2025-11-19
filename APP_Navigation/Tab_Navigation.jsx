import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Dashboard from './../Screen/Home';
import Appointments from './../Screen/Appoinment';
import MedicalRecords from './../Screen/MadicalRecords';
import ProfileSettings from './../Screen/Settings';

const Tab = createBottomTabNavigator();

function TabNavigate() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#00A9FF',
        tabBarInactiveTintColor: '#6C757D',
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E5E5E5',
          height: 60,
          paddingBottom: 8,
        },
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={Dashboard}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <AntDesign name="home" color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name="Appointments"
        component={Appointments}
        options={{
          tabBarLabel: 'Appointments',
          tabBarIcon: ({ color, size }) => (
            <AntDesign name="calendar" color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name="Records"
        component={MedicalRecords}
        options={{
          tabBarLabel: 'Records',
          tabBarIcon: ({ color, size }) => (
            <AntDesign name="folder1" color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name="ProfileSettings"
        component={ProfileSettings}
        options={{
          tabBarLabel: 'ProfileSettings',
          tabBarIcon: ({ color, size }) => (
            <AntDesign name="user" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default TabNavigate;
