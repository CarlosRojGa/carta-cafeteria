import './App.css'
import Contenedor from './Contenedor/Contenedor'
import categorias from './Datos/categorias'
function App() {
  return (
    <div className="contenedor">
      <Contenedor categorias={categorias}/>
    </div>
  )
}

export default App
