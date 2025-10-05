import { createContext, useState } from "react";

// 1️⃣ Create the context
export const CreateTripContext = createContext(null);

// 2️⃣ Create the provider
export function CreateTripProvider({ children }) {
  const [tripData, setTripData] = useState(null); // store trip data here

  return (
    <CreateTripContext.Provider value={{ tripData, setTripData }}>
      {children}
    </CreateTripContext.Provider>
  );
}
