import Header from "@/components/header"
import Footer from "@/components/footer"
import Career from "@/components/careers"


export default function aboutus() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {<Career/>}
      </main>
      <Footer />
    </div>
  )
}