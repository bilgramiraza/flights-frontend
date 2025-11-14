import { useState } from "react";
import { Visibility, Weather } from "../types/Flight";
import { getCurrentISODate } from "../services/utils";

interface FormProp {
  handleCreation: (
    date: string,
    weather: string,
    visibility: string,
    comment: string
  ) => Promise<boolean>;
  error: string | null;
}

function FlightsForm({ handleCreation, error }: FormProp) {
  const [date, setDate] = useState<string>(getCurrentISODate());
  const [weather, setWeather] = useState<string>(Object.values(Weather)[0]);
  const [visibility, setVisibility] = useState<string>(Object.values(Visibility)[0]);
  const [comment, setComment] = useState<string>('');

  const handleDate = (event: React.ChangeEvent<HTMLInputElement>) => setDate(event.target.value);
  const handleWeather = (event: React.ChangeEvent<HTMLSelectElement>) => setWeather(event.target.value);
  const handleVisibility = (event: React.ChangeEvent<HTMLInputElement>) => setVisibility(event.target.value);
  const handleComment = (event: React.ChangeEvent<HTMLInputElement>) => setComment(event.target.value);


  // Have first element be default selected
  const visibilityRadioElement = Object.values(Visibility).map((v, i) => {
    return (
      <label>
        <input type="radio" name="visibility" value={v.toString()} onChange={handleVisibility} defaultChecked={!i} required />
        {v.toString()}
      </label>
    );
  });

  const weatherSelectElement = Object.values(Weather).map((w) => {
    return (
      <option value={w.toString()} >
        {w.toString()}
      </option>
    );
  });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (date === '' || weather === '' || visibility === '') return;
    const status = await handleCreation(
      date,
      weather,
      visibility,
      comment
    );
    if (status) {
      setDate(getCurrentISODate());
      setWeather('');
      setVisibility('');
      setComment('');
    }
  };

  return (
    <div>
      <h3>Diary Form</h3>
      {error && <p>{error}</p>}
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
              {...weatherSelectElement}
            </select>
          </label>
        </div>
        <div>
          Visibility:
          {...visibilityRadioElement}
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
