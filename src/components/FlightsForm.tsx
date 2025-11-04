import { useState } from "react";

interface FormProp {
  handleCreation: (
    date: string,
    weather: string,
    visibility: string,
    comment: string
  ) => Promise<boolean>;
}

function FlightsForm({ handleCreation }: FormProp) {
  const [date, setDate] = useState<string>('');
  const [weather, setWeather] = useState<string>('');
  const [visibility, setVisibility] = useState<string>('');
  const [comment, setComment] = useState<string>('');

  const handleDate = (event: React.ChangeEvent<HTMLInputElement>) => setDate(event.target.value);
  const handleWeather = (event: React.ChangeEvent<HTMLInputElement>) => setWeather(event.target.value);
  const handleVisibility = (event: React.ChangeEvent<HTMLInputElement>) => setVisibility(event.target.value);
  const handleComment = (event: React.ChangeEvent<HTMLInputElement>) => setComment(event.target.value);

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
      setDate('');
      setWeather('');
      setVisibility('');
      setComment('');
    } else {
      console.error('Invalid');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Date:
        <input type="date" value={date} onChange={handleDate} required />
      </label>
      <label>
        Weather:
        <input type="text" value={weather} onChange={handleWeather} required />
      </label>
      <label>
        Visibility:
        <input type="text" value={visibility} onChange={handleVisibility} required />
      </label>
      <label>
        Comment:
        <input type="text" value={comment} onChange={handleComment} />
      </label>
      <button type="submit">
        Submit
      </button>
    </form>
  );
}

export default FlightsForm;
