import React, { use } from 'react'
import { useState } from 'react'
import axios from 'axios'

function Weather() {
    const [city,setCity]=useState([])
    
    const [temp,setTemp]=useState('')
    async function handleform(e){
        e.preventDefault()
        console.log(city)

        let api= await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=466ddaa21a8de191e9f608bd11a56acb`)
        console.log(api.data)
        setCity(api.data)
        console.log(api.data.main.temp)
       setTemp(api.data.main.temp)
    }
  return (
    <div>
        <form action="" onSubmit={handleform}>
            <input onChange={e=>setCity(e.target.value)} value={city} type="text" className='text-field' placeholder='enter city'/>
            <button type='submit'>Search</button>
        </form>
        {city ? <h2>{temp}</h2> : <>No Data</>}
    </div>
  )
}

export default Weather