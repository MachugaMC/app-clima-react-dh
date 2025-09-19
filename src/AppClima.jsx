import { useState } from 'react';
import './AppClima.css';

export const AppClima = () => {
  
  const [ciudad, setCiudad] = useState('');
  const [climaInfo, setClimaInfo] = useState(null);

  const urlBase = "https://api.openweathermap.org/data/2.5/weather";

  // LA API esta alojada en PROFESIONAL DEVELOPER 
  const API_KEY = "TU_API";
  const difKelvin = 273.15; //para lograr obtener grados celsious debemos restar este numero a los grafos Kelvin

  const llamadoClima = async() => {
    try {
      const respuesta = await fetch(`${urlBase}?q=${ciudad}&appid=${API_KEY}&lang=es`);
      const datos = await respuesta.json();

      setClimaInfo(datos);


    } catch (error) {
      alert(error);
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    llamadoClima();
    
  }

  const handleCityChange = (event) =>  {
    setCiudad(event.target.value);
  }

  return (
    <>
      <div className="container">
        <h1>Aplicación de Clima</h1>

        <form onSubmit={handleSubmit}>
          <input 
          type="text" 
          placeholder="Ingresa una ciudad"
          value={ciudad}
          onChange={handleCityChange}
          />
          <button type="submit">Buscar</button>
        </form>

        {climaInfo && (
          <div>
            <h2>{climaInfo.name}, {climaInfo.sys.country}</h2>
            <p>La temperatura actual es: { Math.floor(climaInfo.main.temp - difKelvin) } °C</p>
            <p className='p'>La condición meteorológica actual: <strong>{climaInfo.weather[0].description}</strong></p>
            <img src={`https://api.openweathermap.org/img/wn/${climaInfo.weather[1].icon}@2x.png`} alt=''/>
          </div>
        )}
      </div>
    </>
  );
};
