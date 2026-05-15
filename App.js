import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import PrayerDetailScreen from './screens/PrayerDetailScreen';
import SettingsScreen from './screens/SettingsScreen';
import WeeklyScreen from './screens/WeeklyScreen';
import AboutScreen from './screens/AboutScreen';

const Stack = createNativeStackNavigator();
export default function App() {
  const [city, setCity] = useState('Hebron');
  const [country, setCountry] = useState('Palestine');
  const [method, setMethod] = useState(3);

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#ffffff' },
          headerTintColor: '#1d1d1d',
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: '#ffffff' },
        }}
      >
        <Stack.Screen name="Home" options={{ title: 'Mawaqit' }}>
          {(props) => (
            <HomeScreen
              {...props}
              city={city}
              country={country}
              method={method}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="PrayerDetail"
          component={PrayerDetailScreen}
          options={({ route }) => ({
            title: route.params?.name || 'Prayer Detail',
          })}
        />

        <Stack.Screen name="Settings" options={{ title: 'Settings' }}>
          {(props) => (
            <SettingsScreen
              {...props}
              city={city}
              country={country}
              method={method}
              setCity={setCity}
              setCountry={setCountry}
              setMethod={setMethod}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Weekly" options={{ title: 'Weekly View' }}>
          {(props) => (
            <WeeklyScreen
              {...props}
              city={city}
              country={country}
              method={method}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="About"
          component={AboutScreen}
          options={{ title: 'About' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
