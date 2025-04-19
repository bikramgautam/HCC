import Header from "@/components/header"
import Footer from "@/components/footer"
import PrivacyPolicy from "@/components/privacy-policy"


export default function privacy_policy() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {<PrivacyPolicy/>}
      </main>
      <Footer />
    </div>
  )
}