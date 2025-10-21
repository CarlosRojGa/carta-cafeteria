import './Product.css'


function Product({name, price}) {
    return (
        <div className="product">
            <p className='name'>{name}</p>
            <p className='price'>{price.toFixed(2)}</p>
        </div>
    )

}

export default Product
