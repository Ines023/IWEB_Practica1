import { latLonATile } from './utils/osm'

import mockTile from './assets/mocktile.png'
import CONFIG from './config/config'

function Tile({ latitud, longitud }) {
  const { x, y } = latLonATile(latitud, longitud, CONFIG.tile_zoom)
  const src = CONFIG.use_server
    ? `${CONFIG.tile_server_url}/${CONFIG.tile_zoom}/${x}/${y}.png`
    : mockTile

  return (
    <div id="tileosm" className="tile">
      <h3>Mapa</h3>
      <img src={src} alt={`Mapa de ${latitud}, ${longitud}`} />
      <small>© OpenStreetMap contributors</small>
    </div>
  )
}

export default Tile
