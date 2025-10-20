import { useEffect, useState } from "react";
import type { FlightEntry } from "./types/Flight";
import axios from "axios";

function App() {
  const [flights, setFlights] = useState<FlightEntry[]>([]);

  useEffect(() => {
    axios.get<FlightEntry[]>('http://localhost:3000/api/diaries').then(response => {
      console.log(response.data)
      setFlights(response.data);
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
