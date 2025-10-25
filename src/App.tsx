import { useEffect, useState } from "react";
import type { FlightEntry } from "./types/Flight";
import { getAllFlights } from "./services/flightService";

function App() {
  const [flights, setFlights] = useState<FlightEntry[]>([]);

  useEffect(() => {
    getAllFlights().then(data => {
      setFlights(data)
    })
  }, []);

  const list = flights.map(item => <li key={item.id}>{item.date} {item.weather} {item.visibility}</li>);
  return (
    <div>
      <h1>Flights Frontend</h1>
      <ul>
        {list}
      </ul>
    </div>
  );
}

export default App
