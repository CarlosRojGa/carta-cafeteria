import Product from './Product/Product';
import './Products.css'


function Products({categorias}) {
    const listItems = categorias.menu.coffee.map(product =>
        <Product name={product.name} price={product.price} />
    );

    const listItems2 = categorias.menu.desserts.map(product =>
        <Product name={product.name} price={product.price} />
      
    );
    return (
        <section>
        <h2>Coffee</h2>
        <img src='https://cdn.freecodecamp.org/curriculum/css-cafe/coffee.jpg' alt='Icono1'/>
        <ul>
            {listItems}
        </ul>
        <h2>Desserts</h2>
        <img src='https://cdn.freecodecamp.org/curriculum/css-cafe/pie.jpg' alt='Icono2'/>
        <ul>
            {listItems2}
        </ul>
        </section>
    )

}

export default Products;
