function ProductCard({name="phone",brand="default" ,img, children}) {
    return (
        <div className="product_card">
            <h1>{children}</h1>
            <img src={img} alt="" />
            <p>Name : {name}</p>
            <p>Brand : {brand}</p>
            <p>Category : Smartphone </p>
            <button>Details </button>
        </div>
    )
}
export default ProductCard;