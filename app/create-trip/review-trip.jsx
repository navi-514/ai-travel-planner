import { useNavigation } from 'expo-router';
import { onAuthStateChanged } from 'firebase/auth';
import moment from 'moment';
import { useContext, useEffect, useState } from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import { auth } from '../../configs/FirebaseConfig';
import { CreateTripContext } from '../../context/CreateTripContext';

export default function ReviewTrip() {
  const navigation = useNavigation();
  const { tripData } = useContext(CreateTripContext);
  const [user, setUser] = useState(null);

  useEffect(() => {
    navigation.setOptions({ headerShown: true, headerTransparent: true, headerTitle: '' });

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) setUser(currentUser);
      else console.warn('User not logged in!');
    });

    return () => unsubscribe();
  }, []);

  if (!tripData || Object.keys(tripData).length === 0) return <Text>Loading...</Text>;

  const handleBuildTrip = () => {
    if (!user) {
      Alert.alert('Login Required', 'Please log in to save your trip.');
      return;
    }

    // Save tripData to Firestore directly
    navigation.navigate('create-trip/GenerateTrip', { tripData });
  };

  return (
    <View style={{ padding: 20, paddingTop: 75, backgroundColor: '#fff', height: '100%' }}>
      <Text style={{ fontSize: 34, fontFamily: 'outfit-bold', marginTop: 20 }}>Review Trip</Text>

      {/* Destination */}
      <View style={{ marginTop: 20, flexDirection: 'row', gap: 15 }}>
        <Text style={{ fontSize: 50 }}>📍</Text>
        <View>
          <Text style={{ fontSize: 20, color: '#555' }}>Destination</Text>
          <Text style={{ fontSize: 22, fontFamily: 'outfit-bold', marginTop: 5 }}>
            {tripData.locationInfo?.name}
          </Text>
        </View>
      </View>

      {/* Travel Dates */}
      <View style={{ marginTop: 20, flexDirection: 'row', gap: 15 }}>
        <Text style={{ fontSize: 40 }}>📆</Text>
        <View>
          <Text style={{ fontSize: 20, color: '#555' }}>Travel Date</Text>
          <Text style={{ fontSize: 22, fontFamily: 'outfit-bold', marginTop: 5 }}>
            {moment(tripData.startDate).format('DD MMM')} To {moment(tripData.endDate).format('DD MMM')} ({tripData.totalDays} days)
          </Text>
        </View>
      </View>

      {/* Traveler Info */}
      <View style={{ marginTop: 20, flexDirection: 'row', gap: 15 }}>
        <Text style={{ fontSize: 40 }}>🕺🏻</Text>
        <View>
          <Text style={{ fontSize: 20, color: '#555' }}>Who is Traveling</Text>
          <Text style={{ fontSize: 22, fontFamily: 'outfit-bold', marginTop: 5 }}>
            {tripData.traveler?.title} ({tripData.traveler?.people} person)
          </Text>
        </View>
      </View>

      {/* Budget */}
      <View style={{ marginTop: 20, flexDirection: 'row', gap: 15 }}>
        <Text style={{ fontSize: 40 }}>💰</Text>
        <View>
          <Text style={{ fontSize: 20, color: '#555' }}>Budget</Text>
          <Text style={{ fontSize: 22, fontFamily: 'outfit-bold', marginTop: 5 }}>
            {tripData.budget}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={{ padding: 15, backgroundColor: '#000', borderRadius: 10, marginTop: 80 }}
        onPress={handleBuildTrip}
      >
        <Text style={{ color: '#fff', textAlign: 'center', fontSize: 16 }}>Build My Trip</Text>
      </TouchableOpacity>
    </View>
  );
}
