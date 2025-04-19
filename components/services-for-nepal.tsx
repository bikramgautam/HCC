"use client"

import { useState } from "react"

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState("priest-service")
  const [showModal, setShowModal] = useState(false)
  const [modalContent, setModalContent] = useState<{
    title: string
    description: string
    details: string[]
    pricing: string[]
  } | null>(null)

  const phoneNumber = "9779745432650" // Nepal number without the + for the URL

  const services = [
    {
      id: "priest-service",
      title: "Priest Service",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-6"
        >
          <path d="M14 3v4a1 1 0 0 0 1 1h4" />
          <path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2z" />
          <path d="M9 17h6" />
          <path d="M9 13h6" />
        </svg>
      ),
      shortDescription:
        "Our experienced priests perform a wide range of traditional Hindu rituals and ceremonies for all occasions.",
      fullDescription:
        "The शुभम् ज्योतिष परामर्श सेवा offers comprehensive priest services for all religious ceremonies and rituals. Our knowledgeable priests are well-versed in traditional Vedic practices and can perform ceremonies in your home, at our temple, or at your chosen venue.",
      features: [
        "Daily pujas and rituals",
        "Wedding ceremonies (Vivah)",
        "Naming ceremonies (Namkaran)",
        "Housewarming ceremonies (Griha Pravesh)",
        "Funeral rites (Antyesti)",
        "Festival celebrations",
        "Special yagnas and homas",
        "Car and vehicle pujas",
        "Business opening ceremonies",
      ],
      pricing: [
        "Basic home puja: NPR 2,500 - 5,000",
        "Wedding ceremony: NPR 15,000 - 25,000",
        "Griha Pravesh: NPR 7,500 - 12,000",
        "Special yagnas: NPR 10,000 - 30,000",
        "Festival pujas: NPR 3,500 - 7,500",
      ],
    },
    {
      id: "matrimony-service",
      title: "Matrimony Service",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-6"
        >
          <path d="M20 17.5c-1.5-1-2-5.5-3-6.5" />
          <path d="M10 13c1-1 2.5-1 3.5-1" />
          <path d="M10 16c1.5 0 3 .5 3 2" />
          <path d="M22 16c0 4-2.5 6-5 6" />
          <path d="M15 16.5c-.6 1.5-2.5 3.5-4 3.5-3 0-4-6-2-9 1.4-2.1 3-3 5-3 4.3 0 6.7 5 8 9" />
          <path d="M7 16.5c-3.1-.1-6.9-1.7-6.9-5.5 0-3 4-3 6.9-3 2 0 5.2 1.7 5.2 3.5" />
          <path d="M2.5 9.5c-.7-1.5-.7-4 .5-5.5 1.5-2 4.5-2 6.5 1" />
          <path d="M10.5 9.5c1-1.5 2-3.5 3.5-4" />
          <path d="M15 7.5c.5-1.5 1.5-3 3-3" />
          <path d="M18.5 4c1-.5 2-.5 3 0" />
        </svg>
      ),
      shortDescription:
        "Find your perfect match with our traditional yet modern matrimony services based on Hindu values and compatibility.",
      fullDescription:
        "Our Matrimony Service combines traditional Hindu values with modern matching approaches to help you find a compatible life partner. We offer personalized matchmaking services with a focus on cultural compatibility, family values, and astrological harmony.",
      features: [
        "Personalized matchmaking",
        "Verified profiles with family background checks",
        "Horoscope matching and compatibility analysis",
        "Pre-marriage counseling",
        "Wedding planning assistance",
        "Community matrimonial events",
        "Discreet and confidential service",
        "Regular updates on potential matches",
        "Family involvement as per your preference",
      ],
      pricing: [
        "Basic registration: NPR 2,000",
        "Standard package (3 months): NPR 7,500",
        "Premium package (6 months): NPR 15,000",
        "Elite package (12 months): NPR 25,000",
        "Kundali matching: NPR 3,500 per match",
      ],
    },
    {
      id: "vastu-service",
      title: "Vastu Service",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-6"
        >
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
      shortDescription: "Harmonize your living and working spaces with our expert Vastu Shastra consultation services.",
      fullDescription:
        "Vastu Shastra is the ancient Hindu science of architecture and design that aims to create harmony between humans and nature. Our Vastu experts provide comprehensive consultations to help you create balanced, prosperous, and positive environments in your home or business.",
      features: [
        "Complete property evaluation",
        "Directional analysis and recommendations",
        "Room-by-room Vastu assessment",
        "Remedial measures for Vastu defects",
        "Construction planning guidance",
        "Business premises optimization",
        "Vastu for prosperity and wealth",
        "Energy balancing recommendations",
        "Follow-up consultations",
      ],
      pricing: [
        "Basic Vastu consultation: NPR 5,000",
        "Residential property (up to 2000 sq ft): NPR 10,000",
        "Commercial property: NPR 15,000 - 25,000",
        "Pre-construction planning: NPR 20,000",
        "Remedial measures implementation: Varies based on requirements",
      ],
    },
    {
      id: "kundali-matching",
      title: "Kundali Matching",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-6"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a4.2 4.2 0 0 0 4 4 4.2 4.2 0 0 1 3 2 4.2 4.2 0 0 1-1 5 4.2 4.2 0 0 0-2 4 4.2 4.2 0 0 1-4 3 4.2 4.2 0 0 0-4-3 4.2 4.2 0 0 1-3-2 4.2 4.2 0 0 1 1-5 4.2 4.2 0 0 0 2-4 4.2 4.2 0 0 1 4-4z" />
        </svg>
      ),
      shortDescription:
        "Ensure marital harmony and compatibility with our detailed Kundali matching services based on Vedic astrology.",
      fullDescription:
        "Kundali Matching (also known as Guna Milan) is an essential aspect of Hindu marriages. Our expert astrologers analyze the birth charts of prospective bride and groom to determine compatibility across various aspects of life and relationship harmony.",
      features: [
        "Detailed 36-point Ashtakoot analysis",
        "Mangal Dosha examination",
        "Planetary position analysis",
        "Compatibility for temperament and nature",
        "Financial prosperity assessment",
        "Health and longevity compatibility",
        "Children and progeny analysis",
        "Detailed written report",
        "Remedial measures if needed",
      ],
      pricing: [
        "Basic Kundali matching: NPR 3,500",
        "Detailed compatibility analysis: NPR 7,500",
        "Premium package with remedial measures: NPR 12,000",
        "Urgent service (24 hours): Additional NPR 2,000",
        "International matching: NPR 10,000",
      ],
    },
    {
      id: "astrology-consulting",
      title: "Astrology Consulting",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-6"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          <path d="M19 3v4" />
          <path d="M21 5h-4" />
        </svg>
      ),
      shortDescription:
        "Gain insights into your life path, challenges, and opportunities with our expert Vedic astrology consultations.",
      fullDescription:
        "Our Astrology Consulting service provides personalized Vedic astrological readings to help you understand your life path, make informed decisions, and navigate challenges. Our experienced astrologers offer insights into various aspects of life including career, relationships, health, and spiritual growth.",
      features: [
        "Comprehensive birth chart analysis",
        "Planetary transit effects",
        "Dasha analysis and predictions",
        "Career and financial guidance",
        "Relationship and marriage insights",
        "Health and wellbeing assessment",
        "Spiritual path guidance",
        "Gemstone recommendations",
        "Remedial measures and rituals",
      ],
      pricing: [
        "Basic consultation (30 minutes): NPR 2,500",
        "Detailed life reading (60 minutes): NPR 5,000",
        "Yearly prediction: NPR 7,500",
        "Career/business specific: NPR 4,500",
        "Relationship/marriage specific: NPR 4,500",
        "Written report: Additional NPR 2,000",
      ],
    },
    {
      id: "puja-products",
      title: "Puja Products",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-6"
        >
          <path d="m7 11 4.08 10.35a1 1 0 0 0 1.84 0L17 11" />
          <path d="M17 7A5 5 0 0 0 7 7" />
          <path d="M17 7a2 2 0 0 1 0 4H7a2 2 0 0 1 0-4" />
        </svg>
      ),
      shortDescription:
        "Authentic and high-quality puja items, religious artifacts, and spiritual products for all your worship needs.",
      fullDescription:
        "Our Puja Products store offers a wide range of authentic and high-quality items for all your religious and spiritual needs. From daily worship essentials to special ceremony items, we provide carefully sourced products that adhere to traditional standards.",
      features: [
        "Puja thalis and sets",
        "Deity idols and statues",
        "Yantras and sacred symbols",
        "Incense, dhoop, and aromatics",
        "Prayer beads and malas",
        "Religious texts and books",
        "Ceremonial clothes and accessories",
        "Havan and yagna materials",
        "Prasad and offering items",
      ],
      pricing: [
        "Basic puja kits: NPR 1,500 - 3,000",
        "Deity idols: NPR 2,000 - 25,000",
        "Puja thalis: NPR 1,200 - 7,500",
        "Yantras: NPR 1,500 - 10,000",
        "Custom puja sets: Price varies based on requirements",
      ],
    },
  ]

  const handleBookService = (serviceTitle: string) => {
    const message = `I'm interested in booking the ${serviceTitle} at शुभम् ज्योतिष परामर्श सेवा`
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank")
  }

  const openServiceDetails = (service: any) => {
    setModalContent({
      title: service.title,
      description: service.fullDescription,
      details: service.features,
      pricing: service.pricing,
    })
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setTimeout(() => setModalContent(null), 300) // Clear content after animation
  }

  return (
    <div className="min-h-screen bg-[#FF9933] text-gray-900 p-3 sm:p-4 md:p-6 lg:p-8 xl:p-12">
      <div className="w-full max-w-xs sm:max-w-sm md:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto bg-white/90 rounded-lg shadow-lg p-4 sm:p-5 md:p-6 lg:p-8 xl:p-10">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-4 sm:mb-6 text-[#FF9933] tracking-tight">
          शुभम् ज्योतिष परामर्श सेवा
        </h1>

        <div className="space-y-4 sm:space-y-5 md:space-y-6 text-xs sm:text-sm md:text-base leading-relaxed">
          <section>
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2 sm:mb-3 text-[#FF9933]">
              शुभम् ज्योतिष परामर्श सेवा
            </h2>
            <p className="mb-2 sm:mb-3">
              Welcome to our comprehensive range of traditional Hindu services. We offer authentic and personalized
              services to meet your spiritual, cultural, and religious needs. Our experienced priests, astrologers, and
              Vastu experts are dedicated to preserving and sharing Hindu traditions with the community.
            </p>
            <p className="mb-2 sm:mb-3">
              All our services can be booked via WhatsApp for your convenience. Simply click on the "Book via WhatsApp"
              button for any service you're interested in, and our team will promptly assist you.
            </p>
          </section>

          {/* Service Navigation Tabs */}
          <div className="overflow-x-auto pb-2">
            <div className="flex space-x-2 min-w-max">
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setActiveTab(service.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap flex items-center gap-2 ${
                    activeTab === service.id
                      ? "bg-[#FF9933] text-white"
                      : "bg-[#FFF1E0] text-[#FF9933] hover:bg-[#FFE0C0]"
                  }`}
                >
                  <span className="hidden sm:inline">{service.icon}</span>
                  {service.title}
                </button>
              ))}
            </div>
          </div>

          {/* Active Service Content */}
          {services
            .filter((service) => service.id === activeTab)
            .map((service) => (
              <div key={service.id} className="border border-gray-200 rounded-lg p-4 sm:p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-[#FF9933] p-2 bg-[#FFF1E0] rounded-full">{service.icon}</div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#FF9933]">{service.title}</h3>
                </div>

                <p className="mb-6">{service.fullDescription}</p>

                <div className="mb-6">
                  <h4 className="font-medium mb-2 text-lg">What We Offer:</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="mr-2 text-[#FF9933] flex-shrink-0 mt-1"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="font-medium mb-2 text-lg">Pricing:</h4>
                  <ul className="space-y-1">
                    {service.pricing.map((price, index) => (
                      <li key={index} className="flex items-start">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="mr-2 text-[#FF9933] flex-shrink-0 mt-1"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <path d="M12 8v8" />
                          <path d="M8 12h8" />
                        </svg>
                        {price}
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-gray-500 mt-2">
                    * Prices may vary based on specific requirements and complexity.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => handleBookService(service.title)}
                    className="px-4 py-2 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-md font-medium flex items-center justify-center gap-2 transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Book via WhatsApp
                  </button>
                  <button
                    onClick={() => openServiceDetails(service)}
                    className="px-4 py-2 bg-[#FF9933] hover:bg-[#E88A2E] text-white rounded-md font-medium flex items-center justify-center gap-2 transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="16" x2="12" y2="12" />
                      <line x1="12" y1="8" x2="12.01" y2="8" />
                    </svg>
                    More Details
                  </button>
                </div>
              </div>
            ))}

          {/* Other Services Preview */}
          <section>
            <h3 className="text-lg font-semibold mb-3 text-[#FF9933]">Other Services</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {services
                .filter((service) => service.id !== activeTab)
                .map((service) => (
                  <div
                    key={service.id}
                    className="border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => setActiveTab(service.id)}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="text-[#FF9933]">{service.icon}</div>
                      <h4 className="font-medium text-[#FF9933]">{service.title}</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{service.shortDescription}</p>
                    <button className="text-[#FF9933] text-sm font-medium hover:underline flex items-center">
                      View Details
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="ml-1"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  </div>
                ))}
            </div>
          </section>

          <section className="bg-[#FFF1E0] p-4 sm:p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-2 text-[#FF9933]">Book a Service</h3>
            <p className="mb-3">
              For personalized service inquiries or to schedule an appointment, please contact us via WhatsApp. Our team
              is available to assist you with any questions you may have.
            </p>
            <button
              onClick={() => handleBookService("Custom Service")}
              className="px-4 py-2 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-md font-medium flex items-center justify-center gap-2 transition-colors w-full sm:w-auto"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Contact via WhatsApp
            </button>
          </section>

          <div className="text-center text-xs sm:text-sm mt-6 sm:mt-8 pt-3 sm:pt-4 border-t border-gray-300">
            <p>
              शुभम् ज्योतिष परामर्श सेवा is dedicated to preserving and promoting Hindu traditions and spiritual practices.
              All services are performed according to authentic Vedic traditions.
            </p>
            <p className="mt-2">Contact: +977 9745432650 | Email: info@shubhamjyotish.np</p>
          </div>
        </div>
      </div>

      {/* Modal for service details */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-gray-200">
              <h3 className="text-xl font-semibold text-[#FF9933]">{modalContent?.title}</h3>
            </div>
            <div className="p-5">
              <p className="mb-4">{modalContent?.description}</p>
              <h4 className="font-medium mb-2">Services Included:</h4>
              <ul className="list-disc pl-5 space-y-1 mb-4">
                {modalContent?.details.map((detail, index) => (
                  <li key={index} className="pl-1">
                    {detail}
                  </li>
                ))}
              </ul>
              <h4 className="font-medium mb-2">Pricing:</h4>
              <ul className="list-disc pl-5 space-y-1 mb-4">
                {modalContent?.pricing.map((price, index) => (
                  <li key={index} className="pl-1">
                    {price}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 border-t border-gray-200 flex justify-between">
              <button
                onClick={() => {
                  closeModal()
                  handleBookService(modalContent?.title || "")
                }}
                className="px-4 py-2 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-md font-medium flex items-center justify-center gap-2 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Book Now
              </button>
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-md font-medium transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
