import ClientFile from "./clientFile"


export function generateMetadata(){
  return{
    title: "Shopping Cart|NovaMart",
    description: "Review the items in your shopping cart, update quantities, and proceed safely to secure checkout at NovaMart.",
    openGraph: {
      title: "Shopping Cart|NovaMart",
      description: "Review the items in your shopping cart, update quantities, and proceed safely to secure checkout at NovaMart.",
    }
  }
}

export default function Cart(){
    return(
        <ClientFile />
    )
}
