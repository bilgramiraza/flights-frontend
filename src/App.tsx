import { useEffect, useState } from "react";
import { isVisibility, isWeather, type FlightEntry } from "./types/Flight";
import { createDiaryEntry, getAllFlights } from "./services/flightService";
import FlightsForm from "./components/FlightsForm";

function App() {
  const [flights, setFlights] = useState<FlightEntry[]>([]);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    getAllFlights().then(data => {
      setFlights(data)
    })
  }, []);

  const handleCreation = async (date: string, weather: string, visibility: string, comment: string): Promise<boolean> => {
    if (!isWeather(weather)) {
      setFormError("Invalid Weather");
      return false;
    }
    if (!isVisibility(visibility)) {
      setFormError("Invalid Visibility");
      return false;
    }

    const newFlight = { date, weather, visibility, comment };
    const result = await createDiaryEntry(newFlight);

    if (!result.ok) {
      console.error(result.error);
      setFormError(result.error);
      return false;
    }
    setFlights(prev => prev.concat(result.data));
    setFormError(null);
    return true;
  };

  const list = flights.map(item => <li key={item.id}>{item.date} {item.weather} {item.visibility}</li>);
  return (
    <div>
      <h1>Flights Frontend</h1>
      <ul>
        {list}
      </ul>
      <FlightsForm handleCreation={handleCreation} error={formError} />
    </div>
  );
}

export default App;
