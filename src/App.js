// import React, { useState } from 'react';
// import axios from 'axios';
// // var img;
// var iconurl;
// function App() {
//   const [weatherData, setWeatherData] = useState(null);
//   const [city, setCity] = useState('');

//   const API_KEY = 'e4c6a454dcb774d1f41209bc6fef887d';

//   const getWeather = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axios.get(
//         `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
//       );
//       setWeatherData(response.data);
//       console.log(response.data);

//       var iconcode = weatherData.weather[0].icon;

//       iconurl = "http://openweathermap.org/img/w/" + iconcode + ".png";

   

//     } catch (error) {
//       console.error(error);
//     }
//   };
  

//   return (
//     <div className="App">
//       <header className="App-header">
//         <h1>Weather App</h1>
//         <form onSubmit={getWeather}>
//           <input
//             type="text"
//             value={city}
//             onChange={(e) => setCity(e.target.value)}
//             placeholder="Enter city"  
//           />
//           <button type="submit">Check In</button>
//         </form>
//         {weatherData && (
//           <div>
//             <h2>{weatherData.name}</h2>
//             <div className="temp">
//               <img src='../high-temperature.png' width="100px" height="100px" alt={weatherData.main.temp} />
//               <p>{weatherData.main.temp} °C</p>
//             </div>
//             <div className='weather-card'>
//               {
//                 <img src={iconurl} width="100px" height="100px" alt={weatherData.weather[0].description} />
//               }
//               <p>{weatherData.weather[0].description}</p>
//             </div>
//             <div className="weather-card">
//               <img src='../cloud.png' width="100px" height="100px" alt={weatherData.main.humidity} />
//               <p>{weatherData.main.humidity} %</p>
//             </div>

//             <div className="weather-card">
//               <img src="../wind-turbine.png" width="100px" height="100px" alt={weatherData.wind.speed} />
//               <p>{weatherData.wind.speed}</p>
//             </div>
            
//             <div className="weather-card">
//               <img src="../barometer.png" width="100px" height="100px" alt={weatherData.main.pressure} />
//               <p>{weatherData.main.pressure}</p>
//             </div>                        

//             <div className="weather-card">
//               <img src="../sea-level.png" width="100px" height="100px" alt={weatherData.main.sea_level} />
//               <p>{weatherData.main.sea_level}</p>
//             </div>            
//           </div>
//         )}
//       </header>
//     </div>
//   );
// }

// export default App;



import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState('');
  const [iconUrl, setIconUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_KEY = 'e4c6a454dcb774d1f41209bc6fef887d';

  const getWeather = async (e) => {
    e.preventDefault();
    if (city.trim() === '') return;

    setLoading(true);
    setError('');
    setWeatherData(null);

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const iconcode = response.data.weather[0].icon;
      const url = `https://openweathermap.org/img/wn/${iconcode}@2x.png`;

      setWeatherData(response.data);
      setIconUrl(url);
    } catch (err) {
      console.error(err);
      setError('City not found. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Weather App</h1>
        <form onSubmit={getWeather}>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city"
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Checking...' : 'Check In'}
          </button>
        </form>

        {loading && (
          <div className="loader-wrap">
            <div className="spinner"></div>
            <p>Fetching weather for {city}...</p>
          </div>
        )}

        {error && !loading && <p className="error-text">{error}</p>}

        {weatherData && !loading && (
          <div className="fade-in">
            <h2>{weatherData.name}</h2>
            <div className="temp">
              <img
                src="../high-temperature.png"
                width="100px"
                height="100px"
                alt="temperature"
              />
              <p>{weatherData.main.temp} °C</p>
            </div>
            <div className="weather-card">
              <img
                src={iconUrl}
                width="100px"
                height="100px"
                alt={weatherData.weather[0].description}
              />
              <p>{weatherData.weather[0].description}</p>
            </div>
            <div className="weather-card">
              <img
                src="../cloud.png"
                width="100px"
                height="100px"
                alt="humidity"
              />
              <p>{weatherData.main.humidity} %</p>
            </div>
            <div className="weather-card">
              <img
                src="../wind-turbine.png"
                width="100px"
                height="100px"
                alt="wind speed"
              />
              <p>{weatherData.wind.speed}</p>
            </div>
            <div className="weather-card">
              <img
                src="../barometer.png"
                width="100px"
                height="100px"
                alt="pressure"
              />
              <p>{weatherData.main.pressure}</p>
            </div>
            <div className="weather-card">
              <img
                src="../sea-level.png"
                width="100px"
                height="100px"
                alt="sea level"
              />
              <p>{weatherData.main.sea_level}</p>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}

export default App; 
