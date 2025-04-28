"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { text } from "stream/consumers"
import { IframeHTMLAttributes } from "react"

const services = [
  {
    id: 1,
    title: "Matrimony",
    description:
      "Our MJS service provides comprehensive solutions tailored to your specific needs. We combine expertise with innovation to deliver exceptional results.",
    image: "/placeholder.svg?height=300&width=400",
    link: "/matrimony"
  },
  {
    id: 2,
    title: "Astrology",
    description:
      "Explore the universe of possibilities with our Astro service. We help you navigate complex challenges and reach new heights in your endeavors.",
    image: "/placeholder.svg?height=300&width=400",
    link: "/appointment"
  },
  {
    id: 3,
    title: "Products",
    description:
      "Discover our range of high-quality products designed to enhance your experience. Each product is crafted with attention to detail and commitment to excellence.",
    image: "/placeholder.svg?height=300&width=400",
    link: "/products"
  },
  {
    id: 4,
    title: "Priest Services",
    description:
      "Discover our range of high-quality products designed to enhance your experience. Each product is crafted with attention to detail and commitment to excellence.",
    image: "/placeholder.svg?height=300&width=400",
    link: "/appointment"
  },
  {
    id: 5,
    title: "Pooja Services",
    description:
      "Discover our range of high-quality products designed to enhance your experience. Each product is crafted with attention to detail and commitment to excellence.",
    image: "/placeholder.svg?height=300&width=400",
    link: "/appointment"
  },
  {
    id: 6,
    title: "Wedding Certification",
    description:
      "Discover our range of high-quality products designed to enhance your experience. Each product is crafted with attention to detail and commitment to excellence.",
    image: "/placeholder.svg?height=300&width=400",
    link: "/WeddingCertificate"
  },
  {
    id: 7,
    title: "Event Booking",
    description:
      "Discover our range of high-quality products designed to enhance your experience. Each product is crafted with attention to detail and commitment to excellence.",
    image: "/placeholder.svg?height=300&width=400",
    link: "/event"
  },
  {
    id: 8,
    title: "Vastu",
    description:
      "Discover our range of high-quality products designed to enhance your experience. Each product is crafted with attention to detail and commitment to excellence.",
    image: "/placeholder.svg?height=300&width=400",
    link: "/appointment"
  },
  {
    id: 7,
    title: "Kundali - Chinaa",
    description:
      "Discover our range of high-quality products designed to enhance your experience. Each product is crafted with attention to detail and commitment to excellence.",
    image: "/placeholder.svg?height=300&width=400",
    link: "/appointment"
  }
]

export default function AboutServices() {
  const [activePopup, setActivePopup] = useState<number | null>(null)
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0)

  const openPopup = (id: number) => {
    setActivePopup(id)
  }

  const closePopup = () => {
    setActivePopup(null)
  }

  const nextService = () => {
    setCurrentServiceIndex((prev) => (prev === services.length - 1 ? 0 : prev + 1))
  }

  const prevService = () => {
    setCurrentServiceIndex((prev) => (prev === 0 ? services.length - 1 : prev - 1))
  }

  // For mobile view, show only the current service
  const visibleServices = services.slice(currentServiceIndex, currentServiceIndex + 1)

  // For desktop view, show all services
  const allServices = services

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* About Us Column */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-800">About Us</h2>
            <div className="w-20 h-1 bg-[#FB541C]"></div>

            {/* Add image */}
            <div className="mb-6">
              <Image
                src="HCC_pp.jpeg"
                alt="About Us"
                width={400}
                height={300}
                className=" h-auto rounded-lg shadow-md"
                style={{ height: "50%" }}
              />
            </div>

            <p className="text-gray-600 leading-relaxed" style={{ textAlign: "justify" }}>
              We are the bridge that connects Indian and Nepali communities worldwide with Vedic astrology (Jyotish) and Hindu culture. With our services—Astro Jyotish readings, Kundali Matching, Vastu consultation, Priest Services, and duly certified Wedding Certificates (DC, VA, MD)—you can face life's problems with confidence in your cultural heritage. Aside from that, we deal with original Pooja products, astro products (rudraksha, gemstones*), and wedding requirements. By joining hands with the cream of the crop, maybe Nepalese and Indian astrologers, we bring a blend of age-old wisdom and contemporariness to your life with live consultations and worldwide shipping. Our service is a service that goes way beyond; we are the ones who preserve alive in the diaspora generation, the very roots and strengthening the religious growth and communal relations among them, with compassion and faith.

              <br/>֍ ֍ ֍
              सर्वे भवन्तु सुखिनःम֍ ֍ ֍
            </p>
          </div>

          {/* Our Services Column */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-800">Our Services</h2>
            <div className="w-20 h-1 bg-[#FB541C]"></div>

            {/* Mobile Services Carousel */}
            <div className="relative md:hidden">
              <div className="flex overflow-hidden">
                {visibleServices.map((service) => (
                  <div
                    key={service.id}
                    className="w-full flex-shrink-0 bg-white rounded-lg shadow-md p-6 cursor-pointer bg-[#C13E100D] hover:bg-[#FB541C] hover:text-white transition-all"
                    onClick={() => openPopup(service.id)}
                  >
                    <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-white">{service.title}</h3>
                    <p className="text-gray-600 mb-4 group-hover:text-white">
                      Click to learn more about our {service.title} service.
                    </p>
                  </div>
                ))}
              </div>

              {/* Mobile Navigation Arrows */}
              <button
                onClick={prevService}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
                aria-label="Previous service"
              >
                <ChevronLeft className="h-5 w-5 text-gray-800" />
              </button>
              <button
                onClick={nextService}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
                aria-label="Next service"
              >
                <ChevronRight className="h-5 w-5 text-gray-800" />
              </button>

              {/* Mobile Indicators */}
              <div className="flex justify-center mt-4 space-x-2">
                {services.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentServiceIndex(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${index === currentServiceIndex ? "bg-[#FB541C]" : "bg-gray-300"
                      }`}
                    aria-label={`Go to service ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Desktop Services Grid */}
            <div className="hidden md:grid grid-cols-1 lg:grid-cols-3 gap-4">
              {allServices.map((service) => (
                <div
                  key={service.id}
                  className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:bg-[#FB541C] hover:text-white transition-all"
                  onClick={() => openPopup(service.id)}
                >
                  <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-white">{service.title}</h3>
                  <p className="text-gray-600 mb-4 group-hover:text-white">
                    Click to learn more about our {service.title} service.
                  </p>

                </div>
              ))}
            </div>
          </div>
        </div>
      </div>


      {/* Service Popup */}
      {activePopup !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-auto">
            <div className="relative">
              {services.find((s) => s.id === activePopup)?.image && (
                <Image
                  src={services.find((s) => s.id === activePopup)?.image || ""}
                  alt={services.find((s) => s.id === activePopup)?.title || ""}
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
              )}
              <button
                onClick={closePopup}
                className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md hover:bg-gray-100 transition-colors"
                aria-label="Close popup"
              >
                <X className="h-5 w-5 text-gray-800" />
              </button>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                {services.find((s) => s.id === activePopup)?.title}
              </h3>
              <p className="text-gray-600 mb-6">{services.find((s) => s.id === activePopup)?.description}</p>
              <Link
                className="inline-block bg-[#FB541C] hover:bg-[#e64a19] text-white font-medium py-2 px-6 rounded transition-colors"
                href={services.find((s) => s.id === activePopup)?.link || "#"}
                target="_blank"
              >
                Click here
              </Link>
            </div>
          </div>
        </div>


      )}
    </section>

  )
}

