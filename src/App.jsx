import { useState } from 'react'

import Header from './Header'
import Buscador from './Buscador'
import Resultados from './Resultados'
import Tile from './Tile'

import CONFIG from './config/config'
import { mock1 } from './constants/mock'
import './App.css'

function validarInput(latInput, lonInput) {
  if (latInput === null || latInput === undefined || String(latInput).trim() === '') {
    return 'Error: el campo de la latitud no puede estar vacío.'
  }
  if (lonInput === null || lonInput === undefined || String(lonInput).trim() === '') {
    return 'Error: el campo de la longitud no puede estar vacío.'
  }

  const lat = Number(latInput)
  const lon = Number(lonInput)

  if (!Number.isFinite(lat) || lat < -90 || lat > 90) {
    return 'Error: la latitud debe estar entre -90 y 90.'
  }
  if (!Number.isFinite(lon) || lon < -180 || lon > 180) {
    return 'Error: la longitud debe estar entre -180 y 180.'
  }

  return null
}

function App() {
  const [datos, setDatos] = useState(null)
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)
  const [mostrarTile, setMostrarTile] = useState(false)
  const [coordenadas, setCoordenadas] = useState({
    latitud: CONFIG.default_lat,
    longitud: CONFIG.default_lon,
  })

  const buscar = async (latitud, longitud, descargarTile) => {
    setError('')
    setDatos(null)
    setMostrarTile(false)

    const errorValidacion = validarInput(latitud, longitud)

    if (errorValidacion) {
      setError(errorValidacion)
      return
    }
    
    setCoordenadas({ latitud, longitud })

    setCargando(true)
    setMostrarTile(descargarTile)
    try {
      let resultado
      if (CONFIG.force_error) {
        throw new Error('Error forzado por la configuración.')
      }

      if (!CONFIG.use_server) {
        resultado = mock1
      } else {
        const url = `${CONFIG.server_url}?key=${CONFIG.api_key}&q=${latitud},${longitud}&days=3`
        const respuesta = await fetch(url)
        const cuerpo = await respuesta.json()
        if (respuesta.status !== 200) {
          throw new Error(cuerpo?.error?.message || `Error ${respuesta.status}`)
        }
        resultado = cuerpo
      }
      setDatos(resultado)
    } catch (error) {
      setError(`Error: ${error instanceof Error ? error.message : 'no se pudieron cargar los datos.'}`)
    } finally {
      setCargando(false)
    }
  }

  return (
    <>
      <Header />
      <main className="contenido">
        <h2 id="titulo">El tiempo</h2>
        <Buscador
          latitudInicial={CONFIG.default_lat}
          longitudInicial={CONFIG.default_lon}
          onBuscar={buscar}
        />
        {cargando && <p className="estado">Cargando previsión...</p>}
        {error && <div id="error" className="error">{error}</div>}
        {datos && <Resultados numitems={CONFIG.num_items_show} datos={datos} />}
        {mostrarTile && (
          <Tile
            latitud={coordenadas.latitud}
            longitud={coordenadas.longitud}
          />
        )}
      </main>
    </>
  )
}

export default App
