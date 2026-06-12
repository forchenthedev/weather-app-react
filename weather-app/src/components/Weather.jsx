import "./Weather.css"
import { useState } from "react"
import axios from "axios"

function Weather() {

  const [ inputValue, setInputValue] = useState("")
  const [ data, setData] = useState(null)
  const [ error, setError ] = useState("")

  async function searchWeather() {

    try {
         const { data } = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${inputValue}&appid=b6e36433315bcc0826536b1dd508d3ff&units=metric`)
         setData(data)
         setError("")
    } catch (error) {
        setError("city not found")
    }
   
  }



  return (
    <div className="container">
      <div className="weather-box">
        <h2>Weather app</h2>

        <div className="search-row">
          <input type="text" placeholder="Enter a city..." value={inputValue} onChange={(e) => setInputValue(e.target.value)}/>
          <button onClick={() => searchWeather()}>Search</button>
        </div>

        {error && <p className="error">{error}</p>}

        {data && (
            <>
              <div className="weather-main">
                 <p className="city">{data.name}</p>
                 <p className="temp">{data.main.temp}c</p>
                 <p className="description">{data.weather[0].description}</p>
              </div>

              <div className="stats">
                <div className="stat-card">
                   <p className="stat-number">{data.main.humidity}</p>
                   <p className="stat-label">Humidity</p>
                </div>
               <div className="stat-card">
                 <p className="stat-number">{data.wind.speed}</p>
                 <p className="stat-label">Wind</p>
               </div>
               <div className="stat-card">
                  <p className="stat-number">{data.main.feels_like}c</p>
                  <p className="stat-label">Feels like</p>
              </div>
         </div>
        </>    
        )}

        

      </div>
    </div>
  )
}

export default Weather