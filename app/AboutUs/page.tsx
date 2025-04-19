import Header from "@/components/header"
import Footer from "@/components/footer"
import AboutUS from "@/components/aboutus"


export default function aboutus() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {<AboutUS/>}
      </main>
      <Footer />
    </div>
  )
}