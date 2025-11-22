import { useEffect, useState } from "react";
import { Visibility, Weather, type FlightEntry } from "./types/Flight";
import { createDiaryEntry, getAllFlights } from "./services/flightService";
import FlightsForm from "./components/FlightsForm";

function App() {
  const [flights, setFlights] = useState<FlightEntry[]>([]);

  useEffect(() => {
    getAllFlights().then(data => {
      setFlights(data)
    })
  }, []);

  const handleCreation = async (date: string, weather: Weather, visibility: Visibility, comment: string): Promise<null | string> => {
    const newFlight = { date, weather, visibility, comment };
    const result = await createDiaryEntry(newFlight);

    if (!result.ok) {
      console.error(result.error);
      return result.error;
    }
    setFlights(prev => prev.concat(result.data));
    return null;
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
