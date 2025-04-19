import Header from "@/components/header"
// import MainContent from "@/components/main-content"
// import AboutServices from "@/components/about-services"
// import MatchingFeature from "@/components/matching-feature"
import Footer from "@/components/footer"
import PoojaServices from "@/components/pooja-services"


export default function pooja_services() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {<PoojaServices/>}
      </main>
      <Footer />
    </div>
  )
}