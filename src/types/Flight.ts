export enum Weather {
  Sunny = "sunny",
  Rainy = "rainy",
  Cloudy = "cloudy",
  Windy = "windy",
  Stormy = "stormy",
}
export enum Visibility {
  Great = "great",
  Good = "good",
  Ok = "ok",
  Poor = "poor",
}
export interface FlightEntry {
  id: number;
  date: string;
  weather: Weather;
  visibility: Visibility;
  comment?: string;
}
export type NewFlightEntry = Omit<FlightEntry, "id">;

export function isWeather(value: string): value is Weather {
  return ["sunny", "rainy", "cloudy", "windy", "stormy"].includes(value);
}
export function isVisibility(value: string): value is Visibility {
  return ["great", "good", "ok", "poor"].includes(value);
}
