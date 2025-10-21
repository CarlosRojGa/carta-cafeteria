import './Contenedor.css'
import Footer from './Footer/Footer'
import Header from './Header/Header'
import Products from './Products/Products'
import Spacer from './Spacer/Spacer'
import categorias from '../Datos/categorias'

function Contenedor({categorias}) {
  return (
    <>
        <Header />
        <Spacer />
        <Products categorias={categorias} />
        <Spacer />
        <Footer />
    </>
    )
}

export default Contenedor
