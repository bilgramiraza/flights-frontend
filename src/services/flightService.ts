import axios from "axios";
import type { FlightEntry, NewFlightEntry } from "../types/Flight";

const baseUrl = "http://localhost:3000/api/diaries";

export const getAllFlights = async (): Promise<FlightEntry[]> => {
  const response = await axios.get<FlightEntry[]>(baseUrl);
  return response.data;
};

export const createDiaryEntry = async (
  newFlight: NewFlightEntry,
): Promise<[FlightEntry | null, string | null]> => {
  try {
    const response = await axios.post<FlightEntry>(baseUrl, newFlight);
    return [response.data, null];
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.log(error.message);
      if (error.response) {
        console.error(error.response.status, error.response.data);
        return [null, error.response.data];
      } else {
        return [null, "Network Issue"];
      }
    } else {
      console.error(error);
      return [null, "Server Issue"];
    }
  }
};
