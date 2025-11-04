import { useEffect, useState } from "react";
import { isVisibility, isWeather, type FlightEntry } from "./types/Flight";
import { createDiaryEntry, getAllFlights } from "./services/flightService";
import FlightsForm from "./components/FlightsForm";

function App() {
  const [flights, setFlights] = useState<FlightEntry[]>([]);

  useEffect(() => {
    getAllFlights().then(data => {
      setFlights(data)
    })
  }, []);

  const handleCreation = async (date: string, weather: string, visibility: string, comment: string): Promise<boolean> => {
    try {
      if (!isWeather(weather))
        return false;
      if (!isVisibility(visibility))
        return false;

      const newFlight = { date, weather, visibility, comment };
      const response = await createDiaryEntry(newFlight)
      setFlights(flights.concat(response))
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  };

  const list = flights.map(item => <li key={item.id}>{item.date} {item.weather} {item.visibility}</li>);
  return (
    <div>
      <h1>Flights Frontend</h1>
      <ul>
        {list}
      </ul>
      <FlightsForm handleCreation={handleCreation} />
    </div>
  );
}

export default App;
