import Entypo from '@expo/vector-icons/Entypo';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    
      
      <Tabs screenOptions={{headerShown:false,
        tabBarActiveTintColor: '#000',
      }}>
        <Tabs.Screen name="mytrip"
            options={{
                tabBarLabel: 'My Trips',
                tabBarIcon: ({ color }) => <Entypo name="location-pin" 
                size={24} color={color} />
            }}
        />
        <Tabs.Screen name="discover" 
        options={{
                tabBarLabel: 'Discover',
                tabBarIcon: ({ color }) => <Entypo name="globe" 
                size={24} color={color} />
            }}
        />
        <Tabs.Screen name="profile" 
        options={{
                tabBarLabel: 'Profile',
                tabBarIcon: ({ color }) => <Entypo name="user" 
                size={24} color={color} />
            }} />
      </Tabs>
    
  )
}