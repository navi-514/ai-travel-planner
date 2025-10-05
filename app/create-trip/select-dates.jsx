import { useNavigation, useRouter } from 'expo-router';
import { doc, setDoc } from 'firebase/firestore';
import { useContext, useState } from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { CreateTripContext } from '../../context/CreateTripContext';
import { db } from './../../configs/FirebaseConfig'; // adjust path

export default function SelectDates() {
  const navigation = useNavigation();
  const router = useRouter();
  const { tripData, setTripData } = useContext(CreateTripContext);

  const [selectedRange, setSelectedRange] = useState({});

  const onDayPress = (day) => {
    const date = day.dateString;
    if (!selectedRange.start) {
      setSelectedRange({ start: date, end: null, marked: { [date]: { startingDay: true, color: '#00adf5', textColor: 'white' } } });
    } else if (selectedRange.start && !selectedRange.end) {
      let start = new Date(selectedRange.start);
      let end = new Date(date);
      if (end < start) [start, end] = [end, start];

      let range = {};
      let current = new Date(start);
      while (current <= end) {
        const dateStr = current.toISOString().split("T")[0];
        range[dateStr] = { color: '#00adf5', textColor: 'white' };
        current.setDate(current.getDate() + 1);
      }

      range[start.toISOString().split("T")[0]].startingDay = true;
      range[end.toISOString().split("T")[0]].endingDay = true;

      setSelectedRange({
        start: start.toISOString().split("T")[0],
        end: end.toISOString().split("T")[0],
        marked: range,
      });
    } else {
      setSelectedRange({});
    }
  };

  const onConfirm = async () => {
    if (!selectedRange.start || !selectedRange.end) return Alert.alert("Please select start and end dates");

    const start = new Date(selectedRange.start);
    const end = new Date(selectedRange.end);
    const totalDays = Math.round((end - start) / (1000*60*60*24)) + 1;

    const updatedTripData = {
      ...tripData,
      startDate: selectedRange.start,
      endDate: selectedRange.end,
      totalDays,
    };

    try {
      setTripData(updatedTripData); // update context

      // Save to Firestore
      await setDoc(doc(db, "trips", "TRIP_DOC_ID"), updatedTripData);

      // Navigate to next screen
      router.push('/create-trip/select-budget');
    } catch (err) {
      console.error("Error saving trip:", err);
      Alert.alert("Error saving trip. Check console.");
    }
  };

  return (
    <View style={{ paddingTop: 75, backgroundColor: '#fff', height: '100%' }}>
      <Text style={{ fontSize: 28, margin: 20 }}>Select Travel Dates</Text>

      <Calendar
        markingType={'period'}
        markedDates={selectedRange.marked || {}}
        onDayPress={onDayPress}
        minDate={new Date()}
      />

      {selectedRange.start && selectedRange.end && (
        <Text style={{ margin: 20, fontSize: 18 }}>
          Selected: {selectedRange.start} → {selectedRange.end}
        </Text>
      )}

      <TouchableOpacity
        onPress={onConfirm}
        style={{ margin: 20, padding: 15, backgroundColor: '#000', borderRadius: 10 }}
      >
        <Text style={{ color: '#fff', textAlign: 'center', fontSize: 16 }}>Confirm Dates</Text>
      </TouchableOpacity>
    </View>
  );
}
