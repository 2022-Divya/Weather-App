import React, { useState } from 'react'

function App() {

const [location,setLocation] = useState("")
const [weatherData,setWeatherData] = useState([])

const API_KEY = process.env.REACT_APP_API_KEY

const getWeather = () => {
  fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${location}&appid=${API_KEY}`)
  .then(res => res.json())
  .then(json => {
    console.log(json)
    setWeatherData(json)
})
}

  return (
    <div style={{marginLeft:"300px", marginTop:"100px"}}>
       <input onChange={(e) => setLocation(e.target.value)}/>
       <button onClick={getWeather}>Weather</button>
       <br/>
       <h2>Country :{weatherData?.city?.country}</h2>
       <h3>Place   :{weatherData?.city?.name}</h3>
       <h3>Population :{weatherData?.city?.population}</h3>
       <h3>Sunrise :{weatherData?.city?.sunrise}</h3>
       <h3>Sunset :{weatherData?.city?.sunset}</h3>
       <h3>Timezone :{weatherData?.city?.timezone}</h3>
    </div>
  )
}

export default App