import { useState } from 'react'

function Buscador({ latitudInicial, longitudInicial, onBuscar }) {
  const [latitud, setLatitud] = useState(latitudInicial)
  const [longitud, setLongitud] = useState(longitudInicial)
  const [descargarTile, setDescargarTile] = useState(false)

  const enviar = (event) => {
    event.preventDefault()
    onBuscar(latitud, longitud, descargarTile)
  }

  return (
    <form className="buscador" onSubmit={enviar}>
      <div className="campo">
        <label htmlFor="latitud">Latitud</label>
        <input id="latitud" type="number" value={latitud} onChange={(e) => setLatitud(e.target.value)} />
      </div>
      <div className="campo">
        <label htmlFor="longitud">Longitud</label>
        <input id="longitud" type="number" value={longitud} onChange={(e) => setLongitud(e.target.value)} />
      </div>
      <div className="campo">
        <label htmlFor="descargartile">Mostrar mapa</label>
        <div className="tile-check">
          <input id="descargartile" type="checkbox" checked={descargarTile} onChange={(e) => setDescargarTile(e.target.checked)} />
          Descargar tile OSM
        </div>
      </div>

      <button id="buscar" type="submit">Buscar</button>
    </form>
  )
}

export default Buscador
