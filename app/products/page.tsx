import Header from "@/components/header"
import Footer from "@/components/footer"
import Products from "@/components/products"


export default function products() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {<Products/>}
      </main>
      <Footer />
    </div>
  )
}