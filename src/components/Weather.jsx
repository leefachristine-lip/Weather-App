import React, { useState } from 'react'

const Weather = () => {
  

  const [city, setCity] = useState("")
  const [error,setError] = useState("")
  const [weather, setWeather]= useState(null)

 const api_key ="4f8cb59c91d5c3f3937de70625f16181" 

 let city_name ="Jaipur"    

  const handleWeather = async()=>{
    try{
      setError("")
     const response =await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`)
     
     if(!response.ok)throw new Error("City Not Found....👎")
      const record = await response.json()
     console.log(record)
     setWeather(record)
     setCity("")
    }catch(error){
      console.log(error)
      setWeather(null)
     setError(error.message)
     setCity("")
     
    }
  }

 
  return (
    <div className='min-h-screen bg-weather_bg bg-cover bg-no-repeat flex flex-col items-center justify-center'>
    <div className='w-full max-w-md bg-black bg-opacity-60 rounded-xl shadow-2xl p-8 text-white'>
      <h1 className='text-4xl font-bold text-center mb-7 '>Weather App🌎</h1>

      <div className='flex flex-col font-bold gap-6'>
        <input type="text"
        placeholder='Enter City Name...' 
        value={city}
        onChange={(e)=>{setCity(e.target.value)}}
        onKeyDown={(e)=>{e.key === "Enter" && handleWeather()}}
        name="" id="" className='p-2 rounded-xl text-black focus:outline-none shadow-inner'/>
        <button 
        onClick={handleWeather}
        className='bg-cyan-100 text-black font-bold py-2 rounded-xl hover:bg-amber-300 hover:text-white'>Search Weather🔍</button>

         </div>
         {
          error && <p className='text-center text-orange-200 font-semibold mt-4'>{error}</p>
         }
         {
          weather &&  <div className='text-center mt-7'>
          <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt="" className='w-24 h-24 mx-auto animate-bounce drop-shadow-lg'/>
          <h2 className='text-3xl font-bold'>{weather.name}/{weather.country}</h2>
          <p className='text-xl'>{weather.weather[0].   description}</p>
          <p className='text-5xl font-bold mt-2'>{weather.main.temp}°C</p>
           <div className='grid grid-cols-3 text-center gap-3 mt-7'>
          <div className='bg-white text-black opacity-60  rounded-xl p-2 '>
            <p className='font-bold'>Humidity</p>
            <p className='text-gray-700'>{weather.main.humidity}%</p>
          </div>
          <div className='bg-white text-black opacity-60  rounded-xl p-2'>
            <p className='font-bold'>Wind</p>
            <p className='text-gray-700'>{weather.wind.speed}m/s</p>
          </div>
          <div className='bg-white text-black opacity-60  rounded-xl p-2'>
            <p className='font-bold'>Clouds</p>
            <p className='text-gray-700'>{weather.clouds.all}%</p>
          </div>
        </div>
        </div>
}
     
    </div>
    </div>
  )
}

export default Weather