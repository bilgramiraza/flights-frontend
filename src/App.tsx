import { useState } from "react";
import type { FlightEntry } from "./types/Flight";

function App() {
  const [flights, _setFlights] = useState<FlightEntry[]>([]);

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
