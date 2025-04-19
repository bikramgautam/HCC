import Header from "@/components/header"
import Footer from "@/components/footer"
import News_And_Blogs from "@/components/NewsAndBlogs"


export default function NewsAndBlogs() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {<News_And_Blogs/>}
      </main>
      <Footer />
    </div>
  )
}