import { useState } from "react";

export default function Weatherapi() {
  const [data, setData] = useState(null);
  const [newdata, setNewdata] = useState(null);
  const [search, setSearch] = useState("");
  const key = "6edc96d7e11345570721884f53dbd9c1";
  const token = "e30d0b460e3d498dae890736252605";

  async function fetchWeather() {
    if (!search.trim()) {
      alert("Please enter a city name");
      return;
    }

    try {
      const result = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=${key}&units=metric`
      );
      const res = await result.json();
      setData(res);
    } catch (err) {
      console.error("Error fetching weather:", err);
    }
  }

  async function showeather() {
    try {
      const result = await fetch(
        `http://api.weatherapi.com/v1/forecast.json?key=${token}&q=${search}&days=7&aqi=no&alerts=no`
      );
      const res = await result.json();
      setNewdata(res);
      console.log(res);
    } catch (err) {
      console.error("error", err);
    }
  }

  return (
    <div>
      <input
        className="inputfield"
        onChange={(e) => setSearch(e.target.value)}
        value={search}
      />
      <button onClick={fetchWeather}>Search</button>
      <button onClick={showeather}>Forecast</button>

      <div>
        {data ? (
          data.main ? (
            <p>
              {data.name}: {data.main.temp}, {data.weather[0].description}
            </p>
          ) : (
            <p>City not found</p>
          )
        ) : (
          <p>No data yet</p>
        )}

        {newdata?.forecast?.forecastday && (
          <ul>
            {newdata.forecast.forecastday.map((d) => (
              <li key={d.date}>
                {d.date} : {d.day.avgtemp_c},{" "}
                {d.day.condition.text}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
