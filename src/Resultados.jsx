import Tarjeta from './Tarjeta'

function Resultados({ numitems, datos }) {
  const dias = datos?.forecast?.forecastday?.slice(0, numitems) ?? []
  return (
    <section id="resultados" className="resultados">
      <h2>El tiempo en {datos.location.name}, {datos.location.country}</h2>
      <p>Código Timezone: {datos.location.tz_id}</p>
      <div className="tarjetas">
        {dias.map((dia) => <Tarjeta key={dia.date} tz={datos.location.tz_id} dia={dia} />)}
      </div>
    </section>
  )
}

export default Resultados
