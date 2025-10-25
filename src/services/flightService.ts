import axios from "axios";
import type { FlightEntry } from "../types/Flight";

const baseUrl = "http://localhost:3000/api/diaries";

export const getAllFlights = async () => {
  const response = await axios.get<FlightEntry[]>(baseUrl);
  return response.data;
};
