import "./styles.css";
import { useState } from "react";
import WeatherCard from "./WeatherCard";

export default function App() {
  const [location, setLocation] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  //PLACE A KEY HERE
  const key = "PUT KEY HERE";

  async function fetchWeatherData(loc) {
    try {
      //hardcoding the api key but that shouldnt change anything
      const response = await fetch(
        `http://api.weatherapi.com/v1/forecast.json?key=${key}&q=${loc}`
      );
      //I am just doing current weather for testing purposes as its the same problem with both
      
      const data = await response.json();
      setWeatherData([{'temp':[data.current.temp_f], icon:data.current.condition.icon}]);
      console.log(JSON.stringify(weatherData))
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="App">
      <h1>debug</h1>
      <p>loc: {location}</p>
      <p>weatherData: {JSON.stringify(weatherData)}</p>
      <h1>app</h1>

      <input onChange={(e) => setLocation(e.target.value)}></input>
      <button onClick={() => fetchWeatherData(location)}>Search</button>
      {weatherData && (
        <>
        <WeatherCard
          temp={weatherData[0]["temp"][0]}
          icon={weatherData[0]["icon"]}
        />
        <WeatherCard
          temp={weatherData[0]["temp"][0]}
          icon={weatherData[0]["icon"]}
        />
        </>
      )}
    </div>
  );
}
