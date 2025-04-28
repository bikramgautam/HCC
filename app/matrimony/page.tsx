import Header from "@/components/header"
import Footer from "@/components/footer"
import Matrimony from "@/components/matrimony"


export default function matrimony() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {<Matrimony/>}
      </main>
      <Footer />
    </div>
  )
}