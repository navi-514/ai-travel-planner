import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Text, View } from 'react-native';
import StartNewTripCard from '../../components/MyTrips/StartNewTripCard';

export default function MyTrip() {
  const [userTrips, setUserTrips] = useState([]); // Replace with actual state management logic
  return (
    <View
      style={{
        padding: 15,
        paddingTop: 45,
        backgroundColor: '#fff',
        height: '100%',
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Text
          style={{
            flex: 1, // Allow text to take available space
            fontSize: 35,
            fontFamily: 'outfit-bold',
            letterSpacing: 1,
          }}
          numberOfLines={1} // Prevents wrapping, but shows as much as possible
          ellipsizeMode="tail" // Adds ... if text is too long
        >
          My Trips
        </Text>
        <Ionicons name="add-circle" size={40} color="black" />
      </View>
      {userTrips?.length == 0 ? 
      <StartNewTripCard />
      : null
      }
    </View>
  );
}