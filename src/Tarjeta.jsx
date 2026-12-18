function Tarjeta({ tz , dia}) {
  const icono = `https:${dia.day.condition.icon}`
  const fechaFormateada = new Date(dia.date_epoch * 1000).toLocaleDateString('es-ES', {timeZone: tz })
  return (
    <div className="tarjeta">
      <h3>{fechaFormateada}</h3>
      <img className="tiempoimg" src={icono} alt={dia.day.condition.text} />
      <p>{dia.day.condition.text}</p>
      <p><span className="maxtemp">{dia.day.maxtemp_c}°C</span> / <span className="mintemp">{dia.day.mintemp_c}°C</span></p>
      <p className="humidity">Humedad: {dia.day.avghumidity}%</p>
      <p className="wind">Viento: {dia.day.maxwind_kph} km/h</p>
    </div>
  )
}

export default Tarjeta