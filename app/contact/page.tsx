import Header from "@/components/header"
import Footer from "@/components/footer"
import Contact from "@/components/contact"


export default function contact() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {<Contact/>}
      </main>
      <Footer />
    </div>
  )
}