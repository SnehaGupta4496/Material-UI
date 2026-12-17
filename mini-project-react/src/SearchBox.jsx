import {useState} from "react";

import Button from '@mui/material/Button';

import TextField from '@mui/material/TextField';
import "./SearchBox.css";

export default function SearchBox({updateInfo})
{
    let [city,setCity]=useState("");
    let[error ,setError]=useState(false);

    const API_URL="https://api.openweathermap.org/data/2.5/weather";
    const API_KEY="2596538a8c63cd65415d54b956bf6f13";

    let genWeatherInfo=async()=>
    {
        try{
        let res=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jres=await res.json();
        let result={
            city:city,
            temp:jres.main.temp,
            tempMin:jres.main.temp_min,
            tempMax:jres.main.temp_max,
            humidity:jres.main.humidity,
            feelslike:jres.main.feels_like,
            weather:jres.weather[0].description,
        };
        return result;
    }catch(err){
        throw err;
    }

    };


    let handleChange=(val)=>{
        setCity(val.target.value);
    };

    let handleSubmit=async (evt)=>{
        try{
        evt.preventDefault();
        console.log()
        setCity("");
        let newInfo=await genWeatherInfo();
        updateInfo(newInfo);
        }catch(err)
        {
            setError(true);
        }
    };

    return (
        <div className='SearchBox'>
            <form onSubmit={handleSubmit}>
                 <TextField 
                 id="city" 
                 label="City Name" 
                 variant="outlined" 
                 value={city}
                 required
                 onChange={handleChange}/>
                 <br></br><br></br>
                  <Button variant="contained" type="submit">Search</Button>
                  {error && <p style={{color:'red',}}>No such place exist!</p>}
            </form>
        </div>
    );
}