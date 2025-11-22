import { useState } from "react";
import { isVisibility, isWeather, Visibility, Weather } from "../types/Flight";
import { getCurrentISODate } from "../services/utils";

interface FormProp {
  handleCreation: (
    date: string,
    weather: Weather,
    visibility: Visibility,
    comment: string
  ) => Promise<null | string>;
}

function FlightsForm({ handleCreation }: FormProp) {
  const [date, setDate] = useState<string>(getCurrentISODate());
  const [weather, setWeather] = useState<Weather>(Object.values(Weather)[0]);
  const [visibility, setVisibility] = useState<Visibility>(Object.values(Visibility)[0]);
  const [comment, setComment] = useState<string>('');
  const [formError, setFormError] = useState<string | null>(null);

  const handleDate = (event: React.ChangeEvent<HTMLInputElement>) => setDate(event.target.value);
  const handleWeather = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const inputValue = event.target.value;
    if (!isWeather(inputValue)) return;
    setWeather(inputValue);
  }
  const handleVisibility = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = event.target.value;
    if (isVisibility(inputValue))
      setVisibility(inputValue);
  }
  const handleComment = (event: React.ChangeEvent<HTMLInputElement>) => setComment(event.target.value);

  // Have first element be default selected
  const visibilityRadioElement = Object.values(Visibility).map((v, i) => {
    return (
      <label key={v.toString()}>
        <input type="radio" name="visibility" value={v.toString()} onChange={handleVisibility} defaultChecked={!i} required />
        {v.toString()}
      </label>
    );
  });

  const weatherSelectElement = Object.values(Weather).map((w) => {
    return (
      <option value={w.toString()} key={w.toString()}>
        {w.toString()}
      </option>
    );
  });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (date === '' || isWeather(weather) || isVisibility(visibility)) return;
    const errorStatus = await handleCreation(
      date,
      weather,
      visibility,
      comment
    );
    if (errorStatus) {
      setFormError(errorStatus);
    } else {
      setDate(getCurrentISODate());
      setWeather(Object.values(Weather)[0]);
      setVisibility(Object.values(Visibility)[0]);
      setComment('');
      setFormError(errorStatus);
    }
  };

  return (
    <div>
      <h3>Diary Form</h3>
      {formError && <p>{formError}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Date:
            <input type="date" value={date} onChange={handleDate} required />
          </label>
        </div>
        <div>
          <label>
            Weather:
            <select name="weather" onChange={handleWeather} value={weather} >
              {weatherSelectElement}
            </select>
          </label>
        </div>
        <div>
          Visibility:
          {visibilityRadioElement}
        </div>
        <div>
          <label>
            Comment:
            <input type="text" value={comment} onChange={handleComment} />
          </label>
        </div>
        <button type="submit">
          Submit
        </button>
      </form>
    </div>
  );
}

export default FlightsForm;
