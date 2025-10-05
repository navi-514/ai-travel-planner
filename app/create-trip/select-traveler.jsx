import { router, useNavigation } from 'expo-router';
import { useContext, useEffect, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import OptionCard from '../../components/MyTrips/OptionCard';
import { SelectTravelesList } from '../../constants/options';
import { CreateTripContext } from '../../context/CreateTripContext';

export default function SelectTraveler() {
  const navigation = useNavigation();
  const [selectedTraveler, setSelectedTraveler] = useState();
  const { tripData, setTripData } = useContext(CreateTripContext);

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      headerTransparent: true,
      headerTitle: '',
    });
  }, []);

  useEffect(() => {
    setTripData({
      ...tripData,
      traveler: selectedTraveler,
    });
  }, [selectedTraveler]);

  useEffect(() => {
    console.log(tripData);
  }, [tripData]);

  return (
    <View
      style={{
        padding: 20,
        paddingTop: 75,
        backgroundColor: '#fff',
        height: '100%',
      }}
    >
      <Text
        style={{
          fontSize: 22,
          fontFamily: 'outfit-bold',
          marginTop: 20,
        }}
      >
        Who's traveling?
      </Text>

      <View style={{ marginTop: 10 }}>
        <Text
          style={{
            fontSize: 15,
            fontFamily: 'outfit-bold',
            color: '#555',
          }}
        >
          Choose your travel companions
        </Text>

        <FlatList
          data={SelectTravelesList}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => setSelectedTraveler(item)}
              style={{ marginVertical: 10 }}
            >
              <OptionCard option={item} selectedOption={selectedTraveler} />
            </TouchableOpacity>
          )}
        />
      </View>

      <TouchableOpacity
        onPress={() => router.push('/create-trip/select-dates')}
        style={{
          padding: 15,
          backgroundColor: '#000',
          borderRadius: 10,
          marginTop: 20,
        }}
      >
        <Text
          style={{
            color: '#fff',
            fontSize: 16,
            fontFamily: 'outfit-medium',
            textAlign: 'center',
          }}
        >
          Continue
        </Text>
      </TouchableOpacity>
    </View>
  );
}
