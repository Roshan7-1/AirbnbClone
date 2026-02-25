import { createContext, useContext, useState } from "react";

const PlaceContext = createContext();

export function PlaceProvider({ children }) {
  const [places, setPlaces] = useState([]);

  return (
    <PlaceContext.Provider value={{ places, setPlaces }}>
      {children}
    </PlaceContext.Provider>
  );
}

export const usePlaces = () => useContext(PlaceContext);