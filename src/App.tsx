import { useEffect, useState } from "react";
import type { FlightEntry, NewFlightEntry } from "./types/Flight";
import { createDiaryEntry, getAllFlights } from "./services/flightService";
import FlightsForm from "./components/FlightsForm";

function App() {
  const [flights, setFlights] = useState<FlightEntry[]>([]);

  useEffect(() => {
    getAllFlights().then(data => {
      setFlights(data)
    })
  }, []);

  const handleCreation = (newFlight: NewFlightEntry) => {
    createDiaryEntry(newFlight)
      .then(data => {
        setFlights(flights.concat(data))
      }).catch(error => {
        console.error(error);
      });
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
