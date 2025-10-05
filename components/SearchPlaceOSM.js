import { useState } from "react";
import { FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function SearchPlaceOSM({ onSelectPlace }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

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
        )}&format=json&addressdetails=1&limit=10`
      );
      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error("❌ OSM API error:", error);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, paddingTop: 75, backgroundColor: "#fff" }}>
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

      <FlatList
        data={results}
        keyExtractor={(item) => item.place_id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              setQuery(item.display_name);
              setResults([]);
              onSelectPlace?.({
                name: item.display_name,
                coordinates: { lat: item.lat, lon: item.lon },
                raw: item,
              });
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
