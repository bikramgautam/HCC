import Header from "@/components/header"
import Footer from "@/components/footer"
import Appointment from "@/components/appointment"


export default function appointment() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header /> 
      <main className="flex-1">
        {<Appointment/>}
      </main>
      <Footer />
    </div>
  )
}