import axios from "axios";
import type { FlightEntry, NewFlightEntry } from "../types/Flight";

const baseUrl = "http://localhost:3000/api/diaries";

export const getAllFlights = async (): Promise<FlightEntry[]> => {
  const response = await axios.get<FlightEntry[]>(baseUrl);
  return response.data;
};

export const createDiaryEntry = async (
  newFlight: NewFlightEntry,
): Promise<FlightEntry> => {
  const response = await axios.post<FlightEntry>(baseUrl, newFlight);
  return response.data;
};
