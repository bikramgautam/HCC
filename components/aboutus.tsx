import { Star, Sun, Moon, Compass, Users, BookOpen } from "lucide-react"

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FF9933] to-[#FF7722] text-slate-900 py-8 px-4 sm:px-6 lg:px-8 font-['Poppins',sans-serif]">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-64 overflow-hidden opacity-20 pointer-events-none">
        <div className="w-96 h-96 rounded-full bg-white absolute -top-48 -left-16"></div>
        <div className="w-96 h-96 rounded-full bg-yellow-200 absolute top-10 right-20"></div>
      </div>

      <div className="max-w-5xl mx-auto relative">
        {/* Header Section with Animation */}
        <div className="bg-gradient-to-r from-[#FF8C00] to-[#FFA500] rounded-2xl shadow-2xl overflow-hidden mb-10 transform hover:scale-[1.01] transition-transform duration-300">
          <div className="relative py-16 px-6 sm:px-12 flex flex-col items-center text-center">
            <div className="absolute inset-0 bg-[url('/placeholder.svg')] bg-cover bg-center opacity-10"></div>
            <div className="absolute inset-0 bg-[#FF9933]/70 backdrop-blur-sm"></div>
            <div className="relative z-10">
              <div className="flex justify-center mb-6">
                <Star className="h-16 w-16 text-yellow-100 animate-pulse" />
              </div>
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white mb-4 tracking-tight font-['Montserrat',sans-serif]">
                Hindu Cultural Center
              </h1>
              <div className="w-32 h-1.5 bg-white/80 rounded-full mx-auto mb-6"></div>
              <p className="text-white text-xl md:text-2xl max-w-2xl mx-auto font-light italic">
                Connecting Ancient Wisdom with Modern Technology
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white/95 rounded-3xl shadow-xl overflow-hidden backdrop-blur-sm">
          {/* AI Astrology Platform Section */}
          <div className="p-6 sm:p-10 md:p-16 border-b border-orange-100">
            <div className="flex flex-col md:flex-row md:items-center gap-8 mb-12">
              <div className="md:w-1/3 flex justify-center">
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-[#FF9933] to-[#FFC266] flex items-center justify-center shadow-lg">
                  <Sun className="h-24 w-24 text-white" />
                </div>
              </div>
              <div className="md:w-2/3">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-[#FF9933] font-['Montserrat',sans-serif] leading-tight">
                  Our AI Astrology Platform
                </h2>
                <p className="text-lg md:text-xl mb-6 text-gray-700 leading-relaxed">
                  At Hindu Cultural Center, we blend ancient Vedic wisdom with cutting-edge artificial intelligence to
                  provide accurate and personalized astrological guidance. Our platform honors the rich traditions of
                  Hindu astrology while making these insights accessible to everyone through modern technology.
                </p>
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                  Founded in 2010, our center has been a beacon of spiritual and cultural enlightenment, serving
                  thousands of seekers on their journey to self-discovery and cosmic understanding.
                </p>
              </div>
            </div>
          </div>

          {/* Mission Section */}
          <div className="p-6 sm:p-10 md:p-16 bg-gradient-to-r from-orange-50 to-white">
            <div className="flex flex-col md:flex-row-reverse md:items-center gap-8 mb-12">
              <div className="md:w-1/3 flex justify-center">
                <div className="w-40 h-40 rounded-full bg-gradient-to-br from-[#FF9933]/80 to-[#FFC266]/80 flex items-center justify-center shadow-lg">
                  <Moon className="h-20 w-20 text-white" />
                </div>
              </div>
              <div className="md:w-2/3">
                <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-[#FF9933] font-['Montserrat',sans-serif]">
                  Our Mission
                </h3>
                <p className="mb-6 text-gray-700 text-lg leading-relaxed">
                  We are dedicated to preserving and promoting the ancient science of Jyotish (Vedic Astrology) while
                  innovating its application through artificial intelligence. Our mission is to provide authentic
                  astrological insights that help individuals navigate life's journey with greater awareness and
                  purpose.
                </p>
                <ul className="space-y-3">
                  {[
                    "Authentic Vedic astrological readings powered by AI",
                    "Personalized guidance for important life decisions",
                    "Educational resources on Hindu astrology and spiritual practices",
                    "Community events connecting seekers with experienced astrologers",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="mt-1 min-w-6">
                        <div className="w-5 h-5 rounded-full bg-[#FF9933] flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-white"></div>
                        </div>
                      </div>
                      <span className="text-gray-700 text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* AI Approach Section */}
          <div className="p-6 sm:p-10 md:p-16 border-t border-orange-100">
            <h3 className="text-2xl sm:text-3xl font-bold mb-8 text-[#FF9933] font-['Montserrat',sans-serif] text-center">
              Our AI Approach
            </h3>
            <div className="flex items-center justify-center mb-10">
              <div className="w-20 h-1 bg-[#FF9933] rounded-full"></div>
            </div>
            <p className="text-lg text-center max-w-3xl mx-auto mb-10 text-gray-700">
              Our proprietary AI system has been trained on thousands of classical texts and the knowledge of master
              astrologers. It analyzes planetary positions, birth charts, and cosmic events to provide insights that are
              truly transformative.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
              {[
                {
                  title: "Personalized",
                  description: "Tailored readings based on your unique birth chart",
                  icon: Users,
                },
                {
                  title: "Accurate",
                  description: "Precise calculations following Vedic principles",
                  icon: Compass,
                },
                {
                  title: "Accessible",
                  description: "Available 24/7 through our digital platform",
                  icon: BookOpen,
                },
                {
                  title: "Ethical",
                  description: "Guidance that empowers while respecting free will",
                  icon: Sun,
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-[#FF9933]/10 to-[#FFC266]/5 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 transform hover:-translate-y-1"
                >
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-[#FF9933]/20 flex items-center justify-center">
                      <item.icon className="h-8 w-8 text-[#FF9933]" />
                    </div>
                  </div>
                  <h4 className="font-bold text-xl mb-3 text-center text-[#FF9933]">{item.title}</h4>
                  <p className="text-center text-gray-700">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Visit Section */}
          <div className="p-6 sm:p-10 md:p-16 bg-gradient-to-b from-[#FF9933]/10 to-white rounded-b-3xl">
            <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-[#FF9933] font-['Montserrat',sans-serif] text-center">
              Visit Our Center
            </h3>
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-1 bg-[#FF9933] rounded-full"></div>
            </div>
            <p className="text-lg text-center mb-6 text-gray-700">
              Experience the perfect harmony of tradition and technology at our physical location:
            </p>
            <div className="max-w-md mx-auto bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-orange-100 mb-10">
              <address className="not-italic text-center text-gray-700 space-y-2">
                <p className="font-medium text-lg">123 Spiritual Path</p>
                <p>Harmony City, HC 12345</p>
                <p>Phone: (555) 123-4567</p>
                <p>Email: info@hinduculturalcenter.org</p>
              </address>
            </div>
            <div className="text-center">
              <a
                href="https://wa.me/18045647610?text=Hello%20Hindu%20Cultural%20Center%2C%20I%20would%20like%20to%20schedule%20an%20astrology%20consultation.%20Please%20contact%20me%20regarding%20available%20appointments.%20Thank%20you."
                className="inline-block bg-gradient-to-r from-[#FF9933] to-[#FF8000] hover:from-[#FF8000] hover:to-[#FF7000] text-white font-bold py-4 px-8 rounded-full transition duration-300 shadow-lg transform hover:scale-105 text-lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Schedule a Consultation by WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Footer Quote */}
        <div className="mt-10 text-center text-white">
          <p className="italic text-lg">"Where ancient wisdom meets modern technology"</p>
        </div>
      </div>
    </div>
  )
}
