import React, { useState } from 'react'
// import './Weather.css';
const WeatherApp = () => {
    const[city,setCity]=useState("");
    const[weather,setWeather]=useState(null);
    const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=e435e9c7871ee8164b040d4c8444a4c4`;
    const handleFetch=async()=>{
      if(!city){
        alert("Please Enter a City Name!")
        return;
      }
      const response= await fetch(URL);
      const data= await response.json();
      setWeather(data);
    };
    // Function to return beautiful weather icons
  const getWeatherIcon = (condition) => {
  const icons = {
    Clear: "https://cdn-icons-png.flaticon.com/512/6974/6974833.png",       // ☀️ Sunny
    Clouds: "https://cdn-icons-png.flaticon.com/512/414/414825.png",       // ☁️ Cloudy
    Rain: "https://cdn-icons-png.flaticon.com/512/3076/3076129.png",       // 🌧️ Rain
    Drizzle: "https://cdn-icons-png.flaticon.com/512/4150/4150897.png",    // 🌦️ Drizzle
    Thunderstorm: "https://cdn-icons-png.flaticon.com/512/1146/1146860.png",// ⚡ Thunderstorm
    Snow: "https://cdn-icons-png.flaticon.com/512/642/642102.png",         // ❄️ Snow
    Mist: "https://cdn-icons-png.flaticon.com/512/4005/4005901.png",       // 🌫️ Mist
    Smoke: "https://cdn-icons-png.flaticon.com/512/4380/4380458.png",      // 💨 Smoke
    Haze: "https://cdn-icons-png.flaticon.com/512/1779/1779807.png",       // 🌁 Haze
    Fog: "https://cdn-icons-png.flaticon.com/512/4151/4151022.png"         // 🌫️ Fog
  };
  return icons[condition] || "https://cdn-icons-png.flaticon.com/512/1163/1163624.png"; // default 🌍
};

  return (
    <div className='app-container'>
      <h1 className="title">🌤️ Weather App</h1>
      <div className='input-container'>
      <input type='text' placeholder='Enter the city' value={city} onChange={(e)=>{setCity(e.target.value)}}/>
      <button onClick={handleFetch}>GetReport</button>
      </div>
      {weather &&(
        <div className='weather-card'>
          <h3>{weather.name},{weather.sys.country}</h3>
          <img
            className="weather-icon"
            src={getWeatherIcon(weather.weather[0].main)}
            alt={weather.weather[0].main}
          />
          <p>🌡️ Temperature: {weather.main.temp} °C</p>
          <p>☁️ Condition: {weather.weather[0].description}</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>🌬️ Wind Speed: {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  )
}

export default WeatherApp
