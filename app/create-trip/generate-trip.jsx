import { onAuthStateChanged } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useContext, useEffect, useState } from 'react';
import { Alert, Image, Text, View } from 'react-native';
import { auth, db } from '../../configs/FirebaseConfig';
import { CreateTripContext } from '../../context/CreateTripContext';

// ⚠️ Replace this with your AI integration or API call


export default function GenerateTrip({ route }) {
  const { tripData: contextTripData } = useContext(CreateTripContext);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const tripData = route?.params?.tripData || contextTripData;

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) setUser(currentUser);
      else console.warn('User not logged in!');
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (user && tripData) generateAiTrip();
  }, [user, tripData]);

  const generateAiTrip = async () => {
    if (!user) {
      Alert.alert('Login Required', 'Cannot generate trip without login.');
      setLoading(false);
      return;
    }

    const FINAL_PROMPT = `
      Generate Travel Plan for Location: ${tripData?.locationInfo?.name},
      for ${tripData?.totalDays} Days and ${tripData?.totalDays - 1} Nights,
      for ${tripData?.traveler?.title} traveler(s), budget: ${tripData?.budget}.
      Provide flight details, hotel options, places to visit nearby, and full itinerary
      in JSON format.
    `;

    try {
      const result = await chatSession.sendMessage(FINAL_PROMPT);
      const textResponse = await result.response.text();
      const tripResp = JSON.parse(textResponse);

      const docId = Date.now().toString();
      await setDoc(doc(db, 'UserTrips', docId), {
        userEmail: user.email,
        tripData: tripResp,
      });

      console.log('✅ Trip saved successfully!');
    } catch (err) {
      console.error('❌ AI generation failed:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={{ padding: 25, marginTop: 75, backgroundColor: '#fff', height: '100%' }}>
        <Text style={{ fontFamily: 'outfit-bold', fontSize: 35, textAlign: 'center' }}>
          Please Wait....
        </Text>
        <Text style={{ fontFamily: 'outfit-medium', fontSize: 25, textAlign: 'center', marginTop: 20 }}>
          We are generating your trip plan...
        </Text>
        <Image
          source={require('./../../assets/images/the-plane-13509.gif')}
          style={{ width: '100%', height: 200, objectFit: 'contain' }}
        />
        <Text style={{ fontFamily: 'outfit', color: '#000', fontSize: 20, textAlign: 'center' }}>
          Do not go back...
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24 }}>Trip generated and saved successfully!</Text>
    </View>
  );
}
