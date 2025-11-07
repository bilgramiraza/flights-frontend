import axios from "axios";
import type { FlightEntry, NewFlightEntry } from "../types/Flight";
import { err, ok, type Result } from "../types/Api";

const baseUrl = "http://localhost:3000/api/diaries";

export const getAllFlights = async (): Promise<FlightEntry[]> => {
  const response = await axios.get<FlightEntry[]>(baseUrl);
  return response.data;
};

export const createDiaryEntry = async (
  newFlight: NewFlightEntry,
): Promise<Result<FlightEntry>> => {
  try {
    const response = await axios.post<FlightEntry>(baseUrl, newFlight);
    return ok(response.data);
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.log(error.message);
      return err(
        error.response ? String(error.response.data) : "Network Issue",
      );
    }
    return err("Unexpected Error");
  }
};
