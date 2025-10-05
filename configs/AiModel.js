import { GoogleGenerativeAI } from "@google/generative-ai";
import * as FileSystem from "expo-file-system";

// ✅ Initialize Gemini with API Key
const apiKey = process.env.EXPO_PUBLIC_GOOGLE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});

// ✅ Generation settings
const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 64,
  maxOutputTokens: 8192,
  responseMimeType: "application/json",
};

// ✅ Create chat session with history
export const chatSession = model.startChat({
  generationConfig,
  history: [
    {
      role: "user",
      parts: [
        {
          text: `Generate Travel Plan for Location : Lokeren, Belgium, for 3 Day and 2 Night for Myself with a Luxury budget with a Flight details , Flight Price with Booking url, Hotels options list with Hotel Name, Hotel address, Price, Hotel image url, geo coordinates, rating, description and Places to visit nearby with placeName, Place Details, Place Image Url, Geo Coordinates, ticket Pricing, Time to travel each of the location for 3 day and 2 night with each day plan with best time to visit in JSON format.`
        }
      ]
    },
    {
      role: "model",
      parts: [
        {
          text: `{
  "travelPlan": {
    "location": "Lokeren, Belgium",
    "coordinates": { "latitude": 51.10364, "longitude": 3.99339 },
    "durationDays": 3,
    "nights": 2,
    "traveler": { "type": "Solo", "count": 1 },
    "budget": {
      "level": "Luxury",
      "currency": "EUR",
      "estimatedTotal": 2500,
      "notes": "Luxury estimate includes premium flights, luxury hotel, dining, transfers and sightseeing."
    },
    "flight": {
      "origin": "New Delhi (DEL) - sample origin; replace with actual origin",
      "destinationAirport": { "name": "Brussels Airport (BRU)", "iata": "BRU" },
      "nearestAirportToLokeren": {
        "name": "Brussels Airport (BRU)",
        "transferToLokeren": "Train or private transfer (~45-75 min)"
      },
      "sampleOptions": [
        {
          "airline": "Multiple (aggregated)",
          "route": "DEL → BRU",
          "class": "Economy",
          "priceEstimate": { "amount": 550, "currency": "USD" },
          "bookingUrl": "https://www.google.com/travel/flights"
        },
        {
          "airline": "Brussels Airlines",
          "route": "DEL → BRU",
          "class": "Business",
          "priceEstimate": { "amount": 2200, "currency": "USD" },
          "bookingUrl": "https://www.skyscanner.net/"
        }
      ]
    },
    "hotelOptions": [
      {
        "name": "Biznis Hotel",
        "address": "Lokeren, Belgium",
        "pricePerNightEstimate": 200,
        "currency": "EUR",
        "rating": 8.3,
        "description": "Garden-front hotel with restaurant and terrace, near Molsbroek Nature Reserve.",
        "geo": { "latitude": 51.119, "longitude": 3.984 },
        "imageUrl": "https://www.booking.com/hotel/be/biznis.html",
        "bookingUrl": "https://www.booking.com/hotel/be/biznis.html"
      },
      {
        "name": "Casa-Cosi",
        "address": "Lokeren outskirts",
        "pricePerNightEstimate": 160,
        "currency": "EUR",
        "rating": 9.2,
        "description": "Luxury guest house with suites, private terrace, sauna, and parking.",
        "geo": { "latitude": 51.110, "longitude": 4.010 },
        "imageUrl": "https://www.booking.com/hotel/be/casa-cosi.nl.html",
        "bookingUrl": "https://www.booking.com/hotel/be/casa-cosi.nl.html"
      }
    ],
    "placesToVisitNearby": [
      {
        "placeName": "Molsbroek Nature Reserve",
        "details": "Wetland reserve ideal for birdwatching and walks.",
        "imageUrl": "https://www.tripadvisor.com/",
        "geo": { "latitude": 51.118, "longitude": 3.987 },
        "ticketPricing": { "amount": 0, "currency": "EUR" },
        "bestTimeToVisit": "Morning or late afternoon"
      },
      {
        "placeName": "Stadsmuseum Lokeren",
        "details": "City museum with Lokeren history exhibits.",
        "imageUrl": "https://www.tripadvisor.com/",
        "geo": { "latitude": 51.103, "longitude": 3.992 },
        "ticketPricing": { "amount": 5, "currency": "EUR" },
        "bestTimeToVisit": "Late morning"
      }
    ],
    "itinerary": [
      {
        "day": 1,
        "morning": "Arrival at Brussels Airport and transfer to Lokeren. Check-in at hotel.",
        "afternoon": "Lunch and visit Stadsmuseum Lokeren.",
        "evening": "Dinner at a fine dining restaurant and relax.",
        "estimatedCost": 250
      },
      {
        "day": 2,
        "morning": "Nature walk at Molsbroek Reserve.",
        "afternoon": "Visit Puyenbroeck Park or short trip to Ghent.",
        "evening": "Luxury dinner in Lokeren.",
        "estimatedCost": 400
      },
      {
        "day": 3,
        "morning": "Local bakery breakfast and stroll.",
        "afternoon": "Check-out and transfer to Brussels Airport.",
        "evening": "Flight departure.",
        "estimatedCost": 150
      }
    ],
    "overallTips": [
      "Book private transfers for comfort.",
      "Carry some EUR cash.",
      "Luxury travelers can upgrade flights and hotel suites."
    ],
    "bestTimeToVisit": "April to June, September to October",
    "localTransport": ["Private transfer", "Regional train", "Walking"]
  }
}`
        }
      ]
    }
  ]
});

// ✅ Optional: Save JSON response locally
export async function savePlanToFile(fileName, content) {
  const path = FileSystem.documentDirectory + fileName;
  await FileSystem.writeAsStringAsync(path, JSON.stringify(content, null, 2));
  console.log("Saved to:", path);
} 
