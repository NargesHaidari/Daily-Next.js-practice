import Product from "./Product";

export default function Products({products}){
    return(
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 mt-20">
            {
                products.map(product => (
                    <Product key={product.id} product={product} />
                ))
            }
        </div>
    )
}