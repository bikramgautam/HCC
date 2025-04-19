import {
    Star,
    Mail,
    Phone,
    MapPin,
    Clock,
    Send,
    MessageSquare,
    Facebook,
    Twitter,
    Instagram,
    Youtube,
  } from "lucide-react"
  
  export default function ContactUs() {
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
                  Contact Us
                </h1>
                <div className="w-32 h-1.5 bg-white/80 rounded-full mx-auto mb-6"></div>
                <p className="text-white text-xl md:text-2xl max-w-2xl mx-auto font-light italic">
                  Reach out for spiritual guidance and astrological insights
                </p>
              </div>
            </div>
          </div>
  
          {/* Main Content */}
          <div className="bg-white/95 rounded-3xl shadow-xl overflow-hidden backdrop-blur-sm">
            {/* Contact Information Section */}
            <div className="p-6 sm:p-10 md:p-16 border-b border-orange-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-[#FF9933] font-['Montserrat',sans-serif] leading-tight">
                    Get In Touch
                  </h2>
                  <p className="text-lg mb-8 text-gray-700 leading-relaxed">
                    We're here to answer any questions you may have about our astrological services, spiritual guidance,
                    or upcoming events. Feel free to reach out to us.
                  </p>
  
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-[#FF9933]/10 p-3 rounded-full">
                        <MapPin className="h-6 w-6 text-[#FF9933]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-gray-800">Our Location</h3>
                        <p className="text-gray-600">123 Spiritual Path</p>
                        <p className="text-gray-600">Harmony City, HC 12345</p>
                      </div>
                    </div>
  
                    <div className="flex items-start space-x-4">
                      <div className="bg-[#FF9933]/10 p-3 rounded-full">
                        <Phone className="h-6 w-6 text-[#FF9933]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-gray-800">Phone</h3>
                        <p className="text-gray-600">+1 804 564 7610</p>
                        <p className="text-gray-600">(555) 123-4567</p>
                      </div>
                    </div>
  
                    <div className="flex items-start space-x-4">
                      <div className="bg-[#FF9933]/10 p-3 rounded-full">
                        <Mail className="h-6 w-6 text-[#FF9933]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-gray-800">Email</h3>
                        <p className="text-gray-600">info@hinduculturalcenter.org</p>
                        <p className="text-gray-600">support@hinduculturalcenter.org</p>
                      </div>
                    </div>
  
                    <div className="flex items-start space-x-4">
                      <div className="bg-[#FF9933]/10 p-3 rounded-full">
                        <Clock className="h-6 w-6 text-[#FF9933]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-gray-800">Hours of Operation</h3>
                        <p className="text-gray-600">Monday - Friday: 9:00 AM - 7:00 PM</p>
                        <p className="text-gray-600">Saturday: 10:00 AM - 5:00 PM</p>
                        <p className="text-gray-600">Sunday: Closed</p>
                      </div>
                    </div>
                  </div>
                </div>
  
                {/* Contact Form */}
                <div className="bg-gradient-to-br from-orange-50 to-white p-6 rounded-2xl shadow-sm">
                  <h2 className="text-2xl font-bold mb-6 text-[#FF9933] font-['Montserrat',sans-serif]">
                    Send Us a Message
                  </h2>
                  <form className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#FF9933] focus:border-[#FF9933] transition duration-200"
                        placeholder="Enter your name"
                      />
                    </div>
  
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#FF9933] focus:border-[#FF9933] transition duration-200"
                        placeholder="Enter your email"
                      />
                    </div>
  
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#FF9933] focus:border-[#FF9933] transition duration-200"
                        placeholder="Enter subject"
                      />
                    </div>
  
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#FF9933] focus:border-[#FF9933] transition duration-200"
                        placeholder="Enter your message"
                      ></textarea>
                    </div>
  
                    <a
                      href="https://wa.me/18045647610?text=Hello%20Hindu%20Cultural%20Center%2C%20I%20would%20like%20to%20get%20in%20touch%20regarding%20your%20services.%20Please%20contact%20me%20at%20your%20earliest%20convenience.%20Thank%20you."
                      className="w-full bg-gradient-to-r from-[#FF9933] to-[#FF8000] hover:from-[#FF8000] hover:to-[#FF7000] text-white font-bold py-3 px-6 rounded-lg transition duration-300 shadow-md flex items-center justify-center"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Send className="h-5 w-5 mr-2" />
                      Send Message via WhatsApp
                    </a>
                  </form>
                </div>
              </div>
            </div>
  
            {/* Map Section */}
            <div className="p-6 sm:p-10 md:p-16 bg-gradient-to-r from-orange-50 to-white">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-[#FF9933] font-['Montserrat',sans-serif] text-center">
                Our Location
              </h2>
              <div className="flex items-center justify-center mb-8">
                <div className="w-20 h-1 bg-[#FF9933] rounded-full"></div>
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg h-[300px] md:h-[400px] bg-gray-200 flex items-center justify-center">
                <div className="text-center p-6">
                  <MapPin className="h-12 w-12 text-[#FF9933] mx-auto mb-4" />
                  <p className="text-gray-600">Interactive map would be displayed here</p>
                  <p className="text-gray-600">123 Spiritual Path, Harmony City, HC 12345</p>
                </div>
              </div>
            </div>
  
            {/* WhatsApp Contact Section */}
            <div className="p-6 sm:p-10 md:p-16 bg-gradient-to-b from-[#FF9933]/10 to-white rounded-b-3xl">
              <div className="max-w-3xl mx-auto text-center">
                <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-[#FF9933] font-['Montserrat',sans-serif]">
                  Need Immediate Assistance?
                </h3>
                <p className="text-lg mb-8 text-gray-700">
                  Connect with us on WhatsApp for quick responses to your questions or to schedule a consultation with our
                  astrologers.
                </p>
                <div className="flex justify-center">
                  <a
                    href="https://wa.me/18045647610?text=Hello%20Hindu%20Cultural%20Center%2C%20I%20would%20like%20to%20schedule%20an%20astrology%20consultation.%20Please%20contact%20me%20regarding%20available%20appointments.%20Thank%20you."
                    className="inline-flex items-center bg-gradient-to-r from-[#FF9933] to-[#FF8000] hover:from-[#FF8000] hover:to-[#FF7000] text-white font-bold py-4 px-8 rounded-full transition duration-300 shadow-lg transform hover:scale-105 text-lg"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageSquare className="h-5 w-5 mr-2" />
                    Contact via WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
  
          {/* Social Media Links */}
          <div className="mt-10 text-center">
            <h3 className="text-xl font-bold text-white mb-4">Connect With Us</h3>
            <div className="flex justify-center space-x-6">
              {[
                { name: "facebook", icon: Facebook },
                { name: "twitter", icon: Twitter },
                { name: "instagram", icon: Instagram },
                { name: "youtube", icon: Youtube },
              ].map((platform) => (
                <a
                  key={platform.name}
                  href={`#${platform.name}`}
                  className="bg-white hover:bg-gray-100 p-3 rounded-full transition duration-300 shadow-md transform hover:scale-110"
                  aria-label={`Visit our ${platform.name} page`}
                >
                  <platform.icon className="h-6 w-6 text-gray-800" />
                </a>
              ))}
            </div>
          </div>
  
          {/* Footer Quote */}
          <div className="mt-6 text-center text-white">
            <p className="italic text-lg">"Where ancient wisdom meets modern technology"</p>
          </div>
        </div>
      </div>
    )
  }
  