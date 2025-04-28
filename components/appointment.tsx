"use client"

import { DialogTrigger } from "@/components/ui/dialog"

import { useState, useEffect, useRef } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Star,
  Clock,
  Sparkles,
  Moon,
  Sun,
  MessageCircle,
  Info,
  ArrowLeft,
  BookOpen,
  MapPin,
  Briefcase,
  Send,
  Search,
} from "lucide-react"
import Image from "next/image"

interface Review {
  id: number
  astrologerId: number
  rating: number
  text: string
  userName: string
  date: string
}

export default function AstrologerBooking() {
  // Replace with an array of objects containing both name and price
  const poojaTypes = [
    { name: "Ganesh Pooja", price: 151 },
    { name: "Satyanarayan Pooja path and katha", price: 195 },
    { name: "Rudri pooja and Path katha", price: 195 },
    { name: "Navagraha Shanti pooja", price: 195 },
    { name: "Vastu / Griha Pravesh pooja", price: 195 },
    { name: "Janmotsab / Ashtachiranjibi pooja", price: 195 },
    { name: "Sharddha / Pitrikarya", price: 195 },
    { name: "Eakaha pooja path / Saptaha", price: 251 },
    { name: "Laksha Barti pooja katha", price: 251 },
    { name: "Jap, pooja patha etc", price: 195 },
    { name: "Namakaran / Nwaran", price: 195 },
    { name: "Pashni / Anna Prashan", price: 195 },
    { name: "Chhewar / Chuda / Mundan", price: 195 },
    { name: "Gunyu Choli / Bashravaran", price: 195 },
    { name: "Bel Bibaha", price: 195 },
    { name: "Bratabandha (Chuda Upanayan Vedarambha samavartan)", price: 251 },
    { name: "Bibaha / wedding ceremony", price: 251 },
    { name: "Engagement / Janai Supari", price: 195 },
    { name: "Purvanga / Nandimukhi", price: 195 },
  ]

  // Set default date to today
  const today = new Date()
  const [date, setDate] = useState<Date | undefined>(today)
  const [bookingComplete, setBookingComplete] = useState(false)
  const [showPopup, setShowPopup] = useState(false)
  const [activeTab, setActiveTab] = useState("astrologers")
  const [selectedAstrologer, setSelectedAstrologer] = useState("")
  const [selectedService, setSelectedService] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [reviewText, setReviewText] = useState("")
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewerName, setReviewerName] = useState("")
  const [astrologerSearchQuery, setAstrologerSearchQuery] = useState("")
  const [serviceSearchQuery, setServiceSearchQuery] = useState("")
  const [astrologerReviews, setAstrologerReviews] = useState<Review[]>([
    {
      id: 1,
      astrologerId: 1,
      rating: 5,
      text: "Excellent reading! Very accurate predictions.",
      userName: "Rahul S.",
      date: "2023-10-15",
    },
    {
      id: 2,
      astrologerId: 1,
      rating: 4,
      text: "Very insightful session. Helped me make important decisions.",
      userName: "Priya M.",
      date: "2023-09-22",
    },
    {
      id: 3,
      astrologerId: 2,
      rating: 5,
      text: "Amazing experience! Highly recommended.",
      userName: "Amit K.",
      date: "2023-10-05",
    },
  ])
  const dialogCloseRef = useRef<HTMLButtonElement>(null)

  const [userName, setUserName] = useState("")
  const [userPhone, setUserPhone] = useState("")
  const [selectedPoojaType, setSelectedPoojaType] = useState("")

  // Show popup with a slight delay for effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  // Function to disable past dates in the calendar
  const disablePastDates = (date: Date) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0) // Reset time to start of day for accurate comparison
    return date < today
  }

  const astrologers = [
    {
      id: 1,
      name: "Rajendra Khanal",
      specialty: "Vedic Astrologer",
      rating: 4.9,
      reviews: 127,
      image: "/Astro Guru.jpg?height=300&width=300",
      availability: "Available today",
      education: "Masters in Vedic Astrology, Banaras Hindu University",
      location: "Virginia, USA",
      experience: "15+ years in Vedic astrology and horoscope analysis",
    },
    {
      id: 2,
      name: "Basudev Marasini",
      specialty: "Vedic Astrologer ",
      rating: 4.8,
      reviews: 93,
      image: "/Basudev Astro Guru.jpg?height=300&width=300",
      availability: "Available tomorrow",
      education: "Master's in Astrology",
      location: "Butwal, Nepal",
      experience: "15 years specializing in Karma Kanda and Jyotish",
    },
    {
      id: 3,
      name: "Aananda Luitel",
      specialty: "Horoscope & Predictions",
      rating: 4.7,
      reviews: 85,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
      education: "Traditional Gurukul Training in Jyotish Shastra",
      location: "Chantilly, VA, USA",
      experience: "20+ years in predictive astrology",
    },
    {
      id: 4,
      name: "Arun Bhattarai",
      specialty: "Palmistry & Face Reading",
      rating: 4.9,
      reviews: 112,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
      education: "Specialized in Hasta Rekha Shastra",
      location: "Gainsville, VA, USA ",
      experience: "18 years in palmistry and face reading",
    },
    {
      id: 5,
      name: "Basav Rajopadhya",
      specialty: "Newar Priest",
      rating: 4.6,
      reviews: 78,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
      education: "Certified Numerologist",
      location: "Dallas, Texas, USA",
      experience: "10 years in numerological analysis",
    },
    {
      id: 6,
      name: "Basudev Ghimire",
      specialty: "Vedic Astrologer",
      rating: 4.8,
      reviews: 95,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
      education: "Certified Tarot Master",
      location: "California, CA, USA",
      experience: "8 years in tarot and spiritual guidance",
    },
    {
      id: 7,
      name: "Bhim Regmi",
      specialty: "Vastu Shastra",
      rating: 4.7,
      reviews: 88,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
      education: "Diploma in Vastu Shastra",
      location: "Manassas, VA, USA",
      experience: "14 years in home and office Vastu consultation",
    },
    {
      id: 8,
      name: "Bhimraj Koirala ",
      specialty: "Vedic Astrologer",
      rating: 4.9,
      reviews: 105,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
      education: "Expert in vedic astrology",
      location: "Manassas, VA, USA",
      experience: "16 years in astrology",
    },
    {
      id: 9,
      name: "Bikram Pandit",
      specialty: "KP Astrology",
      rating: 4.8,
      reviews: 92,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
      education: "Specialized in Krishnamurti Paddhati",
      location: "Dallas, Texas, USA",
      experience: "11 years in KP system astrology",
    },
    {
      id: 10,
      name: "Dilliram Adhikari",
      specialty: "Medical Astrology",
      rating: 4.7,
      reviews: 83,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
      education: "Ayurvedic Medicine and Medical Astrology",
      location: "Manassas, VA, USA",
      experience: "13 years in health-related astrological consultation",
    },
    {
      id: 11,
      name: "Dilliram Upadhya ",
      specialty: "Financial Astrology",
      rating: 4.9,
      reviews: 118,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
      education: "Finance and Vedic Astrology",
      location: "New Jersey, NJ, USA",
      experience: "15 years in business and financial astrology",
    },
    {
      id: 12,
      name: "Dinesh Saatyal",
      specialty: "Relationship Counseling",
      rating: 4.8,
      reviews: 97,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
      education: "Psychology and Vedic Astrology",
      location: "Baltimore, MD, USA",
      experience: "9 years in relationship and marriage counseling",
    },
    {
      id: 13,
      name: "DineshChandra Khanal",
      specialty: "Career Guidance",
      rating: 4.7,
      reviews: 86,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
      education: "Career Counseling and Jyotish",
      location: "Chantilly, VA, USA",
      experience: "12 years in career and educational guidance",
    },
    {
      id: 14,
      name: "Jiban Baral",
      specialty: "Gemstone Consultation",
      rating: 4.9,
      reviews: 110,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
      education: "Gemology and Vedic Astrology",
      location: "Denver, CO, USA",
      experience: "14 years in gemstone recommendation",
    },
    {
      id: 15,
      name: "Durga Khatiwoda",
      specialty: "Puja & Rituals",
      rating: 4.8,
      reviews: 94,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
      education: "Sanskrit and Vedic Rituals",
      location: "Centreville, VA, USA",
      experience: "17 years in conducting Vedic rituals",
    },
    {
      id: 16,
      name: "Khilraj Pandit",
      specialty: "Past Life Reading",
      rating: 4.7,
      reviews: 82,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
      education: "Spiritual Sciences and Regression Therapy",
      location: "Ballisville, MD, USA",
      experience: "10 years in past life regression and analysis",
    },
    {
      id: 17,
      name: "Khimananda Acharya",
      specialty: "Prashna Kundali",
      rating: 4.9,
      reviews: 115,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
      education: "Expert in Horary Astrology",
      location: "Falls church, VA, USA",
      experience: "19 years in answering specific questions through astrology",
    },
    {
      id: 18,
      name: "Padmalal Dhakal ",
      specialty: "Spiritual Healing",
      rating: 4.8,
      reviews: 98,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
      education: "Reiki Master and Vedic Astrologer",
      location: "Luisville, KY, USA",
      experience: "15 years in energy healing and spiritual guidance",
    },
    {
      id: 19,
      name: "Padmanav Joshi",
      specialty: "Muhurta Selection",
      rating: 4.7,
      reviews: 87,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
      education: "Specialized in Electional Astrology",
      location: "Baltimore, MD, USA",
      experience: "16 years in selecting auspicious timings",
    },
    {
      id: 20,
      name: "Purusottam Regmi",
      specialty: "Children's Horoscope",
      rating: 4.9,
      reviews: 108,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
      education: "Child Psychology and Vedic Astrology",
      location: "Manassas, VA, USA",
      experience: "11 years in children's horoscope analysis",
    },
  ]

  const services = [
    {
      id: 1,
      name: "Kundali Milan",
      duration: "1 hr.",
      price: "$51",
      icon: <Star className="h-5 w-5" />,
      description:
        "Comprehensive marriage compatibility analysis based on traditional Vedic astrology principles. Includes Guna Milan, Mangal Dosha check, and overall compatibility assessment.",
    },
    {
      id: 2,
      name: "Graha Nakshtra Analysis",
      duration: "1 hr",
      price: "$51",
      icon: <Sparkles className="h-5 w-5" />,
      description:
        "Detailed analysis of planetary positions and their influence on your life. Includes remedies to mitigate negative influences and enhance positive energies.",
    },
    {
      id: 3,
      name: "Compatibility Analysis",
      duration: "1 hr",
      price: "$51",
      icon: <Moon className="h-5 w-5" />,
      description:
        "In-depth analysis of relationship compatibility for marriage, business partnerships, or family dynamics. Identifies strengths and potential challenges in the relationship.",
    },
    {
      id: 4,
      name: "Future Predictions",
      duration: "1 hr",
      price: "$51",
      icon: <Sun className="h-5 w-5" />,
      description:
        "Forecast of upcoming events and trends in your life based on planetary transits and dashas. Covers career, relationships, health, and finances for the next 1-2 years.",
    },
    {
      id: 5,
      name: "Spiritual Guidance",
      duration: "1 hr",
      price: "$51",
      icon: <MessageCircle className="h-5 w-5" />,
      description:
        "Holistic spiritual counseling combining astrology with ancient wisdom. Helps with spiritual growth, finding purpose, and connecting with your higher self.",
    },
    {
      id: 6,
      name: "Career Consultation",
      duration: "1 hr",
      price: "$60",
      icon: <Briefcase className="h-5 w-5" />,
      description:
        "Professional guidance on career choices, job changes, and business decisions based on your birth chart. Identifies your natural talents and favorable career paths.",
    },
    {
      id: 7,
      name: "Vastu Consultation",
      duration: "1 hr",
      price: "$75",
      icon: <MapPin className="h-5 w-5" />,
      description:
        "Analysis of your home or office space according to Vastu Shastra principles. Includes practical recommendations for improvements to enhance prosperity and well-being.",
    },
    {
      id: 8,
      name: "Gemstone Recommendation",
      duration: "1 hr",
      price: "$45",
      icon: <Sparkles className="h-5 w-5" />,
      description:
        "Personalized gemstone recommendations based on your birth chart. Includes guidance on selection, wearing method, and rituals for maximum benefit.",
    },
    {
      id: 9,
      name: "Annual Horoscope Reading",
      duration: "1 hr",
      price: "$80",
      icon: <BookOpen className="h-5 w-5" />,
      description:
        "Comprehensive year-ahead forecast covering all major life areas. Includes monthly predictions, favorable periods, and potential challenges with remedial measures.",
    },
    {
      id: 10,
      name: "Remedial Measures",
      duration: "1 hr",
      price: "$65",
      icon: <Moon className="h-5 w-5" />,
      description:
        "Customized remedies to address specific problems identified in your birth chart. May include mantras, rituals, gemstones, donations, or lifestyle adjustments.",
    },
    {
      id: 11,
      name: "Pooja Services",
      duration: "Packaged System",
      price: "$151 to $251",
      icon: <Moon className="h-5 w-5" />,
      description: (
        <div>
          <p>We provide these kind of services:</p>
          <ol>
            {poojaTypes.map((type, index) => (
              <li key={index}>
                {index + 1}. {type.name} - ${type.price}
              </li>
            ))}
          </ol>
        </div>
      ),
    },
  ]

  // Filter astrologers based on search query
  const filteredAstrologers = astrologers.filter((astrologer) => {
    const searchQuery = astrologerSearchQuery.toLowerCase()
    return (
      astrologer.name.toLowerCase().includes(searchQuery) ||
      astrologer.specialty.toLowerCase().includes(searchQuery) ||
      astrologer.location.toLowerCase().includes(searchQuery)
    )
  })

  // Filter services based on search query
  const filteredServices = services.filter((service) => {
    const searchQuery = serviceSearchQuery.toLowerCase()
    return (
      service.name.toLowerCase().includes(searchQuery) ||
      (typeof service.description === "string" && service.description.toLowerCase().includes(searchQuery))
    )
  })

  const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"]

  const navigateToBooking = (astrologerId?: string, serviceId?: string) => {
    if (astrologerId) {
      setSelectedAstrologer(astrologerId)
    }
    if (serviceId) {
      setSelectedService(serviceId)
    }
    setActiveTab("booking")
    // Close the dialog using the hidden close button
    if (dialogCloseRef.current) {
      dialogCloseRef.current.click()
    }
  }

  const handleSubmitReview = (astrologerId: number) => {
    if (!reviewText.trim()) {
      alert("Please enter your review text")
      return
    }

    if (!reviewerName.trim()) {
      alert("Please enter your name")
      return
    }

    // Create a new review
    const newReview: Review = {
      id: astrologerReviews.length + 1,
      astrologerId: astrologerId,
      rating: reviewRating,
      text: reviewText,
      userName: reviewerName,
      date: new Date().toISOString().split("T")[0],
    }

    // Add the review to the state
    setAstrologerReviews([...astrologerReviews, newReview])

    // Reset the form
    setReviewText("")
    setReviewerName("")
    setReviewRating(5)

    alert(`Thank you for your ${reviewRating}-star review!`)
  }

  const getAstrologerReviews = (astrologerId: number) => {
    return astrologerReviews.filter((review) => review.astrologerId === astrologerId)
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-red-950 via-red-900 to-red-950 text-white p-4 pb-20 flex items-center justify-center">
      {/* Transparent overlay for popup effect */}
      {/* <div
        className={`fixed inset-0  transition-opacity duration-300 ${showPopup ? "opacity-100" : "opacity-0"}`}
      /> */}

      {/* Popup container */}
      <div
        className={`max-w-md w-full mx-auto bg-transparent  rounded-xl p-6 shadow-2xl border border-red-300 relative z-10 transition-all duration-500 ${showPopup ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
      >
        <h1 className="text-4xl font-extrabold text-center mb-2 mt-2 text-transparent bg-clip-text bg-gradient-to-r from-red-800 to-red-600">
          HCC Booking System
        </h1>
        <p className="text-center text-white font-bold mb-8 text-lg">
          पेसा, नोकरी, व्यापार, शिक्षा, परिवार, विवाह, स्वास्थ्य, यात्रा आदि
        </p>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-red-900 rounded-lg mb-6">
            <TabsTrigger value="astrologers" className="text-base font-bold text-white">
              Astrologers
            </TabsTrigger>
            <TabsTrigger value="services" className="text-base font-bold text-white">
              Services
            </TabsTrigger>
            <TabsTrigger id="booking-tab" value="booking" className="text-base font-bold text-white">
              Book Now
            </TabsTrigger>
          </TabsList>

          <TabsContent value="astrologers" className="space-y-4">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search astrologers by name, specialty, or location..."
                value={astrologerSearchQuery}
                onChange={(e) => setAstrologerSearchQuery(e.target.value)}
                className="bg-white text-black pl-10 border-red-300 focus:border-red-500 focus:ring-red-500"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
            </div>

            <div className="max-h-[60vh] overflow-y-auto pr-1 space-y-4">
              {filteredAstrologers.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-white font-bold">No astrologers found matching your search.</p>
                  <Button
                    variant="outline"
                    className="mt-2 border-red-300 text-white hover:bg-red-800"
                    onClick={() => setAstrologerSearchQuery("")}
                  >
                    Clear Search
                  </Button>
                </div>
              ) : (
                filteredAstrologers.map((astrologer) => (
                  <Card key={astrologer.id} className="bg-white border-red-200 shadow-md">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-amber-400">
                          <Image
                            src={astrologer.image || "/placeholder.svg"}
                            alt={astrologer.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-extrabold text-xl text-black">{astrologer.name}</h3>
                          <p className="text-base text-black font-bold">{astrologer.specialty}</p>
                          <div className="flex items-center mt-1">
                            <Star className="h-4 w-4 fill-amber-400 text-amber-400 mr-1" />
                            <span className="text-sm font-bold text-black">{astrologer.rating}</span>
                            <span className="text-xs text-black font-medium ml-1">
                              ({getAstrologerReviews(astrologer.id).length + astrologer.reviews} reviews)
                            </span>
                          </div>
                          <div className="flex items-center mt-1 text-xs text-green-700 font-bold">
                            <Clock className="h-3 w-3 mr-1" />
                            {astrologer.availability}
                          </div>
                        </div>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" className="bg-red-700 hover:bg-red-800 text-white font-bold">
                              View Profile
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="bg-white border-red-200 text-red-950 max-w-md max-h-[90vh] overflow-y-auto">
                            <DialogClose ref={dialogCloseRef} className="hidden" />
                            <DialogHeader>
                              <DialogTitle className="text-red-800 text-xl font-extrabold">
                                {astrologer.name}
                              </DialogTitle>
                              <DialogDescription className="text-black text-base font-bold">
                                Expert in {astrologer.specialty}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                              <div className="flex items-center gap-4">
                                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-amber-400">
                                  <Image
                                    src={astrologer.image || "/placeholder.svg"}
                                    alt={astrologer.name}
                                    fill
                                    className="object-cover"
                                  />
                                </div>
                                <div>
                                  <div className="flex items-center">
                                    <Star className="h-4 w-4 fill-amber-400 text-amber-400 mr-1" />
                                    <span className="text-sm font-bold text-black">{astrologer.rating}</span>
                                    <span className="text-xs text-black font-medium ml-1">
                                      ({getAstrologerReviews(astrologer.id).length + astrologer.reviews} reviews)
                                    </span>
                                  </div>
                                  <p className="text-sm mt-1 text-black font-bold">{astrologer.availability}</p>
                                </div>
                              </div>

                              <div className="space-y-3">
                                <div className="flex items-start gap-2">
                                  <BookOpen className="h-5 w-5 text-red-700 mt-0.5 flex-shrink-0" />
                                  <div>
                                    <h4 className="font-bold text-black">Education</h4>
                                    <p className="text-sm text-black">{astrologer.education}</p>
                                  </div>
                                </div>

                                <div className="flex items-start gap-2">
                                  <MapPin className="h-5 w-5 text-red-700 mt-0.5 flex-shrink-0" />
                                  <div>
                                    <h4 className="font-bold text-black">Living In</h4>
                                    <p className="text-sm text-black">{astrologer.location}</p>
                                  </div>
                                </div>

                                <div className="flex items-start gap-2">
                                  <Briefcase className="h-5 w-5 text-red-700 mt-0.5 flex-shrink-0" />
                                  <div>
                                    <h4 className="font-bold text-black">Work Experience</h4>
                                    <p className="text-sm text-black">{astrologer.experience}</p>
                                  </div>
                                </div>
                              </div>

                              <div className="space-y-2">
                                <h4 className="font-bold text-black">Available Services:</h4>
                                <ul className="space-y-1 text-sm text-black font-medium">
                                  <li className="flex items-center gap-2">
                                    <Star className="h-4 w-4" />
                                    <span>Astrology Service</span>
                                  </li>
                                  <li className="flex items-center gap-2">
                                    <Sparkles className="h-4 w-4" />
                                    <span>Kundali Matching</span>
                                  </li>
                                  <li className="flex items-center gap-2">
                                    <Moon className="h-4 w-4" />
                                    <span>Vastu Service</span>
                                  </li>
                                </ul>
                              </div>

                              <div className="space-y-2 border-t border-gray-200 pt-4">
                                <h4 className="font-bold text-black">
                                  Reviews ({getAstrologerReviews(astrologer.id).length})
                                </h4>

                                {getAstrologerReviews(astrologer.id).length > 0 && (
                                  <div className="space-y-3 mb-4 max-h-40 overflow-y-auto">
                                    {getAstrologerReviews(astrologer.id).map((review) => (
                                      <div key={review.id} className="bg-gray-50 p-3 rounded-md">
                                        <div className="flex items-center justify-between">
                                          <span className="font-bold text-sm text-black">{review.userName}</span>
                                          <span className="text-xs text-gray-500">{review.date}</span>
                                        </div>
                                        <div className="flex items-center my-1">
                                          {[1, 2, 3, 4, 5].map((star) => (
                                            <Star
                                              key={star}
                                              className={`h-3 w-3 ${star <= review.rating ? "fill-amber-400 text-amber-400" : "text-gray-300"}`}
                                            />
                                          ))}
                                        </div>
                                        <p className="text-sm text-gray-700">{review.text}</p>
                                      </div>
                                    ))}
                                  </div>
                                )}

                                <h4 className="font-bold text-black">Leave a Review</h4>
                                <div className="space-y-2">
                                  <Input
                                    placeholder="Your Name"
                                    value={reviewerName}
                                    onChange={(e) => setReviewerName(e.target.value)}
                                    className="w-full text-black border-red-200"
                                  />
                                  <div className="flex items-center gap-1 mb-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                      <button
                                        key={star}
                                        type="button"
                                        onClick={() => setReviewRating(star)}
                                        className="focus:outline-none"
                                      >
                                        <Star
                                          className={`h-5 w-5 ${star <= reviewRating ? "fill-amber-400 text-amber-400" : "text-gray-300"}`}
                                        />
                                      </button>
                                    ))}
                                  </div>
                                  <Textarea
                                    placeholder="Share your experience with this astrologer..."
                                    value={reviewText}
                                    onChange={(e) => setReviewText(e.target.value)}
                                    className="w-full h-20 text-black border-red-200"
                                  />
                                  <Button
                                    size="sm"
                                    className="bg-amber-500 hover:bg-amber-600 text-white"
                                    onClick={() => handleSubmitReview(astrologer.id)}
                                  >
                                    <Send className="h-4 w-4 mr-1" />
                                    Submit Review
                                  </Button>
                                </div>
                              </div>

                              <Button
                                className="w-full bg-red-700 hover:bg-red-800 text-white font-bold py-3 text-lg mt-4"
                                onClick={() => navigateToBooking(astrologer.id.toString())}
                              >
                                <ArrowLeft className="h-5 w-5 mr-2" />
                                Back to Book Now
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="services" className="space-y-4">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search services by name or description..."
                value={serviceSearchQuery}
                onChange={(e) => setServiceSearchQuery(e.target.value)}
                className="bg-white text-black pl-10 border-red-300 focus:border-red-500 focus:ring-red-500"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
            </div>

            <div className="max-h-[60vh] overflow-y-auto pr-1 space-y-4">
              {filteredServices.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-white font-bold">No services found matching your search.</p>
                  <Button
                    variant="outline"
                    className="mt-2 border-red-300 text-white hover:bg-red-800"
                    onClick={() => setServiceSearchQuery("")}
                  >
                    Clear Search
                  </Button>
                </div>
              ) : (
                filteredServices.map((service) => (
                  <Card key={service.id} className="bg-white border-red-200 shadow-md">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-red-900 flex items-center justify-center text-white">
                          {service.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-extrabold text-lg text-black">{service.name}</h3>
                          <div className="flex items-center text-base text-black font-bold">
                            <Clock className="h-4 w-4 mr-1" />
                            <span>{service.duration}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-extrabold text-red-800">{service.price}</div>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                size="sm"
                                variant="outline"
                                className="mt-1 border-red-500 text-red-700 hover:bg-red-100 font-bold"
                              >
                                Details
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="bg-white border-red-200 text-black">
                              <DialogClose ref={dialogCloseRef} className="hidden" />
                              <DialogHeader>
                                <DialogTitle className="text-red-800 text-xl font-extrabold">
                                  {service.name}
                                </DialogTitle>
                                <DialogDescription className="text-black text-base font-bold">
                                  {service.duration} • {service.price}
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4 py-4">
                                <p className="text-sm text-black font-medium">{service.description}</p>
                                <div className="space-y-2">
                                  <h4 className="font-bold text-black">What's included:</h4>
                                  <ul className="space-y-1 text-sm text-black font-medium">
                                    <li className="flex items-center gap-2">
                                      <Star className="h-4 w-4" />
                                      <span>Personalized analysis</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                      <Sparkles className="h-4 w-4" />
                                      <span>Future predictions</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                      <Moon className="h-4 w-4" />
                                      <span>Guidance on key life decisions</span>
                                    </li>
                                  </ul>
                                </div>
                                <Button
                                  className="w-full bg-red-700 hover:bg-red-800 text-white font-bold py-3 text-lg"
                                  onClick={() => navigateToBooking(undefined, service.id.toString())}
                                >
                                  <ArrowLeft className="h-5 w-5 mr-2" />
                                  Back to Book Now
                                </Button>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="booking" id="booking-tab" className="space-y-4">
            <div className="max-h-[60vh] overflow-y-auto pr-1 space-y-4">
              <Card className="bg-white border-red-200 shadow-md">
                <CardHeader className="pb-2">
                  <CardTitle className="text-red-800 text-xl font-extrabold">Select Astrologer</CardTitle>
                  <CardDescription className="text-black text-base font-bold">
                    Choose who you'd like to consult with
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Select value={selectedAstrologer} onValueChange={setSelectedAstrologer}>
                    <SelectTrigger className="bg-red-900 border-red-800 text-white text-base font-bold">
                      <SelectValue placeholder="Select an astrologer" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-red-200 text-black max-h-60 overflow-y-auto">
                      {astrologers.map((astrologer) => (
                        <SelectItem key={astrologer.id} value={astrologer.id.toString()}>
                          {astrologer.name} - {astrologer.specialty}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              <Card className="bg-white border-red-200 shadow-md">
                <CardHeader className="pb-2">
                  <CardTitle className="text-red-800 text-xl font-extrabold">Select Service</CardTitle>
                  <CardDescription className="text-black text-base font-bold">
                    Choose the type of reading you want
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Select value={selectedService} onValueChange={setSelectedService}>
                    <SelectTrigger className="bg-red-900 border-red-800 text-white text-base font-bold">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-red-200 text-black max-h-60 overflow-y-auto">
                      {services.map((service) => (
                        <SelectItem key={service.id} value={service.id.toString()}>
                          {service.name} - {service.duration} - {service.price}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {selectedService === "11" && (
                    <div className="mt-4">
                      <Label htmlFor="poojaType" className="text-black font-bold">
                        Select Pooja Type
                      </Label>
                      {/* Update the Select component for pooja types to show both name and price */}
                      <Select value={selectedPoojaType} onValueChange={setSelectedPoojaType}>
                        <SelectTrigger
                          id="poojaType"
                          className="bg-red-900 border-red-800 text-white text-base font-bold mt-2"
                        >
                          <SelectValue placeholder="Select a pooja type" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-red-200 text-black max-h-60 overflow-y-auto">
                          {poojaTypes.map((type, index) => (
                            <SelectItem key={index} value={type.name}>
                              {type.name} - ${type.price}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-white border-red-200 shadow-md">
                <CardHeader className="pb-2">
                  <CardTitle className="text-red-800 text-xl font-extrabold">Select Date</CardTitle>
                  <CardDescription className="text-black text-base font-bold">
                    Choose your preferred date
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={disablePastDates}
                    className="bg-white rounded-md border-red-200 text-black"
                  />
                </CardContent>
              </Card>

              <Card className="bg-white border-red-200 shadow-md">
                <CardHeader className="pb-2">
                  <CardTitle className="text-red-800 text-xl font-extrabold">Select Time</CardTitle>
                  <CardDescription className="text-black text-base font-bold">
                    Choose an available time slot
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    {timeSlots.map((time) => (
                      <Button
                        key={time}
                        variant={selectedTime === time ? "default" : "outline"}
                        className={
                          selectedTime === time
                            ? "bg-red-700 hover:bg-red-800 text-white font-bold"
                            : "border-red-300 text-black font-bold hover:bg-red-100 hover:text-red-800"
                        }
                        onClick={() => setSelectedTime(time)}
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-red-200 shadow-md">
                <CardHeader className="pb-2">
                  <CardTitle className="text-red-800 text-xl font-extrabold">Your Information</CardTitle>
                  <CardDescription className="text-black text-base font-bold">
                    Enter your details to complete booking
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-black font-bold">
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        placeholder="Enter your name"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        className="bg-white border-red-200 text-black placeholder:text-red-400 text-base font-medium"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-black font-bold">
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        placeholder="Enter your phone number"
                        value={userPhone}
                        onChange={(e) => setUserPhone(e.target.value)}
                        className="bg-white border-red-200 text-black placeholder:text-red-400 text-base font-medium"
                      />
                    </div>
                    <div className="bg-red-50 p-4 rounded-lg border border-red-200 mt-4">
                      <div className="flex items-start gap-2">
                        <Info className="h-5 w-5 text-red-700 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-black font-bold">
                          We will redirect you to our team for confirmation after you submit your booking request.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-red-100 p-4 rounded-lg border border-red-300 mb-4">
                <p className="text-center text-lg text-red-800 font-bold">Please Confirm My booking</p>
                <p className="text-center text-sm text-red-700 mt-1">
                  Click the button below to confirm your appointment details via WhatsApp
                </p>
              </div>

              <Dialog open={bookingComplete} onOpenChange={setBookingComplete}>
                <Button
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 text-xl flex items-center justify-center gap-2"
                  onClick={() => {
                    // Get selected astrologer name
                    const astrologer =
                      astrologers.find((a) => a.id.toString() === selectedAstrologer)?.name || "Not selected"

                    // Get selected service name
                    const service = services.find((s) => s.id.toString() === selectedService)?.name || "Not selected"

                    // Format the date
                    const formattedDate = date ? date.toLocaleDateString() : "Not selected"

                    // Create detailed message with all booking information
                    const message = `
Hi, I'd like to book an astrology session with the following details:

Astrologer: ${astrologer}
Service: ${service}
${selectedService === "11" ? `Pooja Type: ${selectedPoojaType || "Not selected"}${selectedPoojaType ? ` - $${poojaTypes.find((p) => p.name === selectedPoojaType)?.price || ""}` : ""}` : ""}
Date: ${formattedDate}
Time: ${selectedTime || "Not selected"}
Name: ${userName || "Not provided"}
Phone: ${userPhone || "Not provided"}
`
                    window.open(`https://wa.me/+18045647610?text=${encodeURIComponent(message)}`, "_blank")
                  }}
                >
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
                    className="lucide lucide-message-circle"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                  </svg>
                  Book via WhatsApp
                </Button>
                <DialogContent className="bg-white border-red-200 text-black">
                  <DialogHeader>
                    <DialogTitle className="text-red-800 text-xl font-extrabold">Booking Confirmed!</DialogTitle>
                    <DialogDescription className="text-black text-base font-bold">
                      Your cosmic journey awaits
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                      <p className="text-center text-sm text-black font-bold mb-2">
                        We've sent a confirmation to your phone with all the details.
                      </p>
                      <div className="flex justify-center">
                        <Sparkles className="h-16 w-16 text-red-600" />
                      </div>
                    </div>
                    <Button
                      className="w-full bg-red-700 hover:bg-red-800 text-white font-bold"
                      onClick={() => setBookingComplete(false)}
                    >
                      Return to Home
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
