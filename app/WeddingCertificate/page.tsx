import Header from "@/components/header"
import Footer from "@/components/footer"
import WeddingCertificate from "@/components/WeddingCertificate"


export default function weddding_certificate() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {<WeddingCertificate/>}
      </main>
      <Footer />
    </div>
  )
}