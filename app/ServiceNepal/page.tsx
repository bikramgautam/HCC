import Header from "@/components/header"
import Footer from "@/components/footer"
import ServiceNepal from "@/components/services-for-nepal"


export default function aboutus() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {<ServiceNepal/>}
      </main>
      <Footer />
    </div>
  )
}