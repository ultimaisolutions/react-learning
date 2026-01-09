

function Product({name, price, inStock}){
    
    return(
        <div className="product">
            <h3>Product: {name}</h3>
            <p>${price}</p>
            <p>{inStock ? "In Stock" : "Out of Stock"}</p>
        </div>
    )
}

export default Product;