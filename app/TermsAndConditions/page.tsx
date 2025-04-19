import Header from "@/components/header"
import Footer from "@/components/footer"
import TermsAndConditions from "@/components/terms-and-conditions"


export default function terms_and_conditions() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {<TermsAndConditions/>}
      </main>
      <Footer />
    </div>
  )
}