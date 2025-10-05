import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { Text, TouchableOpacity, View } from "react-native";

export default function StartNewTripCard() {
  const router = useRouter();
  return (
    <View
    style={{
      padding: 20,
      marginTop: 50,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
    }}
    >
    <Ionicons name="location-sharp" size={24} color="black" />
    <Text style={{
        fontSize: 18,
      fontFamily: 'outfit-medium',
      

    }}>
        No trips found
    </Text>

    <Text style={{
        fontSize: 15,
      fontFamily: 'outfit',
        textAlign: 'center',
        color: '#555',
    }}>
        Looks like its time to plan a new travel experience! Get Started below
    </Text>

    <TouchableOpacity
    onPress={()=> router.push('/create-trip/search-place')}
    style={{
        padding: 10,
        backgroundColor: '#000',
        borderRadius: 10,
        paddingHorizontal: 30
    }}
    >
        <Text
        style={{
            color: '#fff',
            fontSize: 16,
            fontFamily: 'outfit-medium',
        }}>Start a new trip</Text>
    </TouchableOpacity>
    </View>
  )
}
