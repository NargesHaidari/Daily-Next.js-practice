import Products from "./components/Products";

export function generateMetadata(){
  return{
    title: "NovaMart Online Store|Shop the best products",
    description: "Your ultimate destination for online shopping of NovaMart. Enjoy fast shipping, authentic products, and unbeatable prices at NovaMart. Shop now!",
    openGraph: {
      title: "NovaMart Online Store|Shop the best products",
      description: "Your ultimate destination for online shopping of NovaMart. Enjoy fast shipping, authentic products, and unbeatable prices at NovaMart. Shop now!",
    }
  }
}

export default async function Home(){
  const res = await fetch("http://fakestoreapi.com/products");
  const products = await res.json();

  return(
    <div>
      <Products products={products} />
    </div>
  )
}