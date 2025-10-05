import { useNavigation, useRouter } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";
import { CreateTripContext } from "../../context/CreateTripContext";

export default function SearchPlace() {
  const navigation = useNavigation();
  const router = useRouter();
  const { tripData, setTripData } = useContext(CreateTripContext);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // Set header options
  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      headerTransparent: true,
      title: "Search",
    });
  }, []);

  useEffect(() => {
    console.log("Current tripData:", tripData);
  }, [tripData]);

  // Search function using OSM Nominatim API
  const searchPlaces = async (text) => {
    setQuery(text);

    if (text.length < 3) {
      setResults([]);
      return;
    }

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
          text
        )}&format=json&addressdetails=1&limit=10`,
        {
          headers: {
            "User-Agent": "my-travel-planner-app", // required by OSM
            "Accept-Language": "en",
          },
        }
      );

      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error("❌ OSM API error:", error);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, paddingTop: 75, backgroundColor: "#fff" }}>
      {/* Search input */}
      <TextInput
        value={query}
        onChangeText={searchPlaces}
        placeholder="Search for a place"
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 10,
          borderRadius: 8,
          marginBottom: 10,
        }}
      />

      {/* Search results */}
      <FlatList
        data={results}
        keyExtractor={(item) => item.place_id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              setQuery(item.display_name);
              setResults([]);

              // Save to your context
              setTripData({
                locationInfo: {
                  name: item.display_name,
                  coordinates: { lat: item.lat, lon: item.lon },
                  raw: item,
                },
              });

              // Navigate to next screen
              router.push("/create-trip/select-traveler");
            }}
            style={{ paddingVertical: 10, borderBottomWidth: 1, borderColor: "#eee" }}
          >
            <Text>{item.display_name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
