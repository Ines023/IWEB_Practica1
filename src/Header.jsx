// Sería más semantico usar un <header> en lugar de un <div> para la cabecera, pero como el enunciado pide un <div> lo pongo así.

import logo from './assets/logo.png'

function Header() {
  return (
    <div id="micabecera"> 
      <img className="milogo" alt="Logo de El tiempo" src={logo}></img>
      <h3 id="mensaje">Bienvenido a la web de Inés García Ruiz</h3>
    </div>
  )
}

export default Header
