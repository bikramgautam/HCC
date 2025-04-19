"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  Star,
  Clock,
  Users,
  Music,
  Sparkles,
  Building,
  Heart,
  Rocket,
  Palette,
  GraduationCap,
  Trophy,
  ArrowLeft,
  AlertCircle,
  Info,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"

// Import the new components
import { WhatsAppButton } from "@/app/components/whatsapp-button"
import { BookingNotice } from "@/app/components/booking-notice"

export default function EventTypeDetails() {
  const router = useRouter()
  const params = useParams()
  const [eventType, setEventType] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  // Add state for booking form
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [date, setDate] = useState<string>(new Date().toISOString().split("T")[0])
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [name, setName] = useState<string>("")
  const [phone, setPhone] = useState<string>("")
  const [selectedLocation, setSelectedLocation] = useState<string>("")
  const [formErrors, setFormErrors] = useState<{
    location?: boolean
    time?: boolean
    name?: boolean
    phone?: boolean
  }>({})

  // Add state for selected addons
  const [selectedAddons, setSelectedAddons] = useState<string[]>([])

  // Define time slots
  const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"]

  // Define locations
  const locations = [
    // Northeast
    { id: "1", name: "New York City", state: "New York" },
    { id: "2", name: "Boston", state: "Massachusetts" },
    // Southeast
    { id: "3", name: "Miami", state: "Florida" },
    { id: "4", name: "Atlanta", state: "Georgia" },
    // Midwest
    { id: "5", name: "Chicago", state: "Illinois" },
    { id: "6", name: "Detroit", state: "Michigan" },
    // Southwest
    { id: "7", name: "Houston", state: "Texas" },
    { id: "8", name: "Phoenix", state: "Arizona" },
    // West Coast
    { id: "9", name: "Los Angeles", state: "California" },
    { id: "10", name: "San Francisco", state: "California" },
    { id: "11", name: "Seattle", state: "Washington" },
    // Mountain Region
    { id: "12", name: "Denver", state: "Colorado" },
    // Other Notable Cities
    { id: "13", name: "Las Vegas", state: "Nevada" },
    { id: "14", name: "Nashville", state: "Tennessee" },
    { id: "15", name: "New Orleans", state: "Louisiana" },
  ]

  // Function to get icon based on event type
  const getEventIcon = (id: string) => {
    switch (id) {
      case "1":
        return <Building className="h-6 w-6" />
      case "2":
        return <Star className="h-6 w-6" />
      case "3":
        return <Sparkles className="h-6 w-6" />
      case "4":
        return <Music className="h-6 w-6" />
      case "5":
        return <Users className="h-6 w-6" />
      case "6":
        return <Heart className="h-6 w-6" />
      case "7":
        return <Rocket className="h-6 w-6" />
      case "8":
        return <Palette className="h-6 w-6" />
      case "9":
        return <GraduationCap className="h-6 w-6" />
      case "10":
        return <Trophy className="h-6 w-6" />
      default:
        return <Star className="h-6 w-6" />
    }
  }

  useEffect(() => {
    // In a real app, you would fetch this data from an API
    // For this demo, we'll use the hardcoded data
    const eventTypes = [
      {
        id: "1",
        name: "Corporate Conference",
        duration: "Full day",
        price: "$1500",
        icon: <Building className="h-6 w-6" />,
        description:
          "Our comprehensive corporate conference package includes everything you need for a successful business event.",
        features: [
          "Professional audio-visual equipment",
          "Dedicated event coordinator",
          "Customizable seating arrangements",
          "High-speed Wi-Fi",
          "Catering options available",
        ],
        suitableFor: ["Annual meetings", "Product launches", "Training sessions", "Industry conferences"],
        additionalServices: [
          { id: "1", name: "Professional photography", price: "$300" },
          { id: "2", name: "Live streaming setup", price: "$250" },
          { id: "3", name: "Post-event report", price: "$150" },
        ],
      },
      {
        id: "2",
        name: "Wedding Reception",
        duration: "6 hours",
        price: "$2500",
        icon: <Star className="h-6 w-6" />,
        description: "Make your special day unforgettable with our premium wedding reception package.",
        features: [
          "Elegant venue decoration",
          "Dedicated wedding coordinator",
          "Dance floor setup",
          "Customizable lighting",
          "Bridal suite access",
        ],
        suitableFor: ["Traditional weddings", "Modern ceremonies", "Intimate gatherings", "Grand celebrations"],
        additionalServices: [
          { id: "1", name: "Professional DJ", price: "$400" },
          { id: "2", name: "Wedding photography", price: "$800" },
          { id: "3", name: "Late-night snack service", price: "$250" },
        ],
      },
      {
        id: "3",
        name: "Birthday Party",
        duration: "4 hours",
        price: "$800",
        icon: <Sparkles className="h-6 w-6" />,
        description: "Celebrate your birthday in style with our fun and festive birthday party package.",
        features: [
          "Themed decorations",
          "Sound system for music",
          "Party coordinator",
          "Flexible space arrangement",
          "Basic lighting setup",
        ],
        suitableFor: ["Children's birthdays", "Milestone celebrations", "Surprise parties", "Theme parties"],
        additionalServices: [
          { id: "1", name: "Professional entertainer", price: "$200" },
          { id: "2", name: "Custom cake", price: "$150" },
          { id: "3", name: "Photo booth", price: "$300" },
        ],
      },
      {
        id: "4",
        name: "Music Concert",
        duration: "3 hours",
        price: "$1200",
        icon: <Music className="h-6 w-6" />,
        description: "Host an amazing concert with our professional music venue setup and equipment.",
        features: [
          "Professional sound system",
          "Stage lighting",
          "Backstage area",
          "Technical staff",
          "Security personnel",
        ],
        suitableFor: ["Local bands", "Solo artists", "Album release parties", "Acoustic sessions"],
        additionalServices: [
          { id: "1", name: "Sound engineer", price: "$300" },
          { id: "2", name: "Video recording", price: "$500" },
          { id: "3", name: "Merchandise table", price: "$100" },
        ],
      },
      {
        id: "5",
        name: "Networking Event",
        duration: "2 hours",
        price: "$600",
        icon: <Users className="h-6 w-6" />,
        description: "Connect professionals in a sophisticated environment with our networking event package.",
        features: [
          "Open floor plan setup",
          "Name badge service",
          "Microphone for announcements",
          "High-top tables",
          "Basic refreshments",
        ],
        suitableFor: ["Industry mixers", "Alumni gatherings", "Professional associations", "Business card exchanges"],
        additionalServices: [
          { id: "1", name: "Professional moderator", price: "$200" },
          { id: "2", name: "Structured networking activities", price: "$150" },
          { id: "3", name: "Follow-up contact list", price: "$100" },
        ],
      },
      {
        id: "6",
        name: "Charity Gala",
        duration: "5 hours",
        price: "$2000",
        icon: <Heart className="h-6 w-6" />,
        description: "Host an elegant charity gala with our comprehensive event package.",
        features: [
          "Red carpet entrance",
          "Elegant table settings",
          "Stage and podium setup",
          "Donation collection system",
          "VIP area",
        ],
        suitableFor: ["Fundraising events", "Awareness campaigns", "Award ceremonies", "Donor appreciation events"],
        additionalServices: [
          { id: "1", name: "Silent auction setup", price: "$350" },
          { id: "2", name: "Professional MC", price: "$500" },
          { id: "3", name: "Donor recognition materials", price: "$250" },
        ],
      },
      {
        id: "7",
        name: "Product Launch",
        duration: "3 hours",
        price: "$1800",
        icon: <Rocket className="h-6 w-6" />,
        description: "Showcase your new product with our professional launch event package.",
        features: [
          "Product display areas",
          "Presentation equipment",
          "Media accommodations",
          "Brand-focused decoration",
          "Demo stations",
        ],
        suitableFor: ["Tech product launches", "Consumer goods debuts", "Service introductions", "Rebranding events"],
        additionalServices: [
          { id: "1", name: "Press kit preparation", price: "$300" },
          { id: "2", name: "Product photography", price: "$400" },
          { id: "3", name: "Social media coverage", price: "$350" },
        ],
      },
      {
        id: "8",
        name: "Art Exhibition",
        duration: "Full day",
        price: "$1000",
        icon: <Palette className="h-6 w-6" />,
        description: "Showcase artwork in a professional setting with our art exhibition package.",
        features: [
          "Gallery-style lighting",
          "Artwork hanging systems",
          "Exhibition catalog",
          "Opening reception setup",
          "Visitor guest book",
        ],
        suitableFor: ["Solo artist exhibitions", "Group shows", "Student showcases", "Photography exhibitions"],
        additionalServices: [
          { id: "1", name: "Professional curator", price: "$500" },
          { id: "2", name: "Artwork labels and descriptions", price: "$150" },
          { id: "3", name: "Wine and cheese reception", price: "$300" },
        ],
      },
      {
        id: "9",
        name: "Graduation Ceremony",
        duration: "4 hours",
        price: "$1200",
        icon: <GraduationCap className="h-6 w-6" />,
        description: "Celebrate academic achievements with our graduation ceremony package.",
        features: [
          "Stage and podium setup",
          "Seating for graduates and guests",
          "Sound system for speeches",
          "Processional area",
          "Photography area",
        ],
        suitableFor: [
          "High school graduations",
          "College commencements",
          "Certificate program completions",
          "Academic honors ceremonies",
        ],
        additionalServices: [
          { id: "1", name: "Professional photographer", price: "$400" },
          { id: "2", name: "Graduation reception", price: "$350" },
          { id: "3", name: "Commemorative programs", price: "$200" },
        ],
      },
      {
        id: "10",
        name: "Sports Tournament",
        duration: "Full day",
        price: "$1600",
        icon: <Trophy className="h-6 w-6" />,
        description: "Host a competitive sports event with our tournament package.",
        features: [
          "Equipment setup",
          "Scorekeeping system",
          "Referee coordination",
          "Team areas",
          "Awards ceremony setup",
        ],
        suitableFor: ["Basketball tournaments", "Volleyball competitions", "Chess championships", "E-sports events"],
        additionalServices: [
          { id: "1", name: "Live scoreboard", price: "$300" },
          { id: "2", name: "Tournament trophies", price: "$250" },
          { id: "3", name: "Sports photographer", price: "$400" },
        ],
      },
    ]

    // Find the event type with the matching ID
    const id = params.id as string
    const foundEventType = eventTypes.find((et) => et.id === id)

    if (foundEventType) {
      setEventType(foundEventType)
    } else {
      // Fallback to a default event type if not found
      setEventType({
        id: id,
        name: `Event Type ${id}`,
        duration: "3 hours",
        price: "$1000",
        icon: <Star className="h-6 w-6" />,
        description: "A premium event package with excellent features for your special occasion.",
        features: ["Professional setup", "Dedicated coordinator", "Quality equipment", "Flexible arrangements"],
        suitableFor: ["Various occasions", "Special celebrations", "Corporate events", "Private parties"],
        additionalServices: [
          { id: "1", name: "Additional service 1", price: "$200" },
          { id: "2", name: "Additional service 2", price: "$300" },
        ],
      })
    }

    setLoading(false)
  }, [params.id])

  const toggleAddon = (addonId: string) => {
    setSelectedAddons((prev) => (prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]))
  }

  const validateForm = () => {
    const errors = {
      location: !selectedLocation,
      time: !selectedTime,
      name: !name.trim(),
      phone: !phone.trim(),
    }

    setFormErrors(errors)

    // Return true if no errors (all fields are filled)
    return !Object.values(errors).some((error) => error)
  }

  const handleBookViaWhatsApp = () => {
    if (validateForm()) {
      const selectedLocationObj = locations.find((loc) => loc.id === selectedLocation)

      // Calculate selected addons
      const additionalServices = eventType?.additionalServices || []
      const selectedAddonsList = additionalServices
        .filter((addon: any) => selectedAddons.includes(addon.id))
        .map((addon: any) => `${addon.name} (${addon.price})`)
        .join("\n- ")

      const addonsText = selectedAddonsList ? `\n\n*Selected Add-ons*:\n- ${selectedAddonsList}` : ""

      const formattedDate = new Date(date).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })

      const message = `
Hi, I'd like to book an event with the following details:

*Event Type*: ${eventType.name} (${eventType.price})
*Location*: ${selectedLocationObj ? selectedLocationObj.name + ", " + selectedLocationObj.state : "Not selected"}
*Date*: ${formattedDate}
*Time*: ${selectedTime || "Not selected"}
*Name*: ${name}
*Phone*: ${phone}${addonsText}

Please confirm my booking. Thank you!
`

      window.open(`https://wa.me/+18045647610?text=${encodeURIComponent(message)}`, "_blank")
    } else {
      // Scroll to the first error
      const errorElements = document.querySelectorAll(".error-highlight")
      if (errorElements.length > 0) {
        errorElements[0].scrollIntoView({ behavior: "smooth", block: "center" })
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-950 via-red-900 to-red-950 text-white p-4 flex items-center justify-center">
        <p className="text-xl font-bold">Loading event type details...</p>
      </div>
    )
  }

  // Ensure we have the required properties with fallbacks
  const features = eventType?.features || []
  const suitableFor = eventType?.suitableFor || []
  const additionalServices = eventType?.additionalServices || []

  return (
    <main className="min-h-screen bg-gradient-to-b from-red-950 via-red-900 to-red-950 text-white p-4 pb-20">
      <div className="max-w-3xl mx-auto">
        <Button
          variant="default"
          className="mb-6 bg-white text-red-800 hover:bg-red-100 hover:text-red-900 font-bold px-5 py-3 text-lg shadow-lg border-2 border-red-300"
          onClick={() => router.back()}
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Event Types
        </Button>

        <Card className="bg-white border-red-200 shadow-md mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-16 h-16 rounded-full bg-red-900 flex items-center justify-center text-white">
                {eventType.icon}
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-extrabold text-red-800">{eventType.name}</h1>
                <div className="flex items-center mt-2">
                  <Clock className="h-5 w-5 text-red-700 mr-1" />
                  <span className="text-lg font-bold text-black">{eventType.duration}</span>
                </div>
                <div className="mt-2 text-2xl font-extrabold text-red-800">{eventType.price}</div>
                <p className="mt-4 text-black">{eventType.description}</p>
                <div className="mt-6">
                  <WhatsAppButton
                    onClick={() => {
                      setShowBookingForm(true)
                      // Scroll to booking form or create it if it doesn't exist yet
                      setTimeout(() => {
                        const bookingForm = document.getElementById("booking-form")
                        if (bookingForm) {
                          bookingForm.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          })
                        }
                      }, 100)
                    }}
                    fullWidth
                    large
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <Card className="bg-white border-red-200 shadow-md">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold text-red-800 mb-4">What's Included</h2>
              <ul className="space-y-2 text-black">
                {features.map((feature: string, index: number) => (
                  <li key={index} className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-amber-500 mt-0.5" />
                    <span className="font-medium">{feature}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-xl font-bold text-red-800 mt-6 mb-4">Suitable For</h2>
              <ul className="space-y-1 text-black pl-5">
                {suitableFor.map((item: string, index: number) => (
                  <li key={index} className="list-disc">
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white border-red-200 shadow-md">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold text-red-800 mb-4">Additional Services</h2>
              {additionalServices.length > 0 ? (
                <ul className="space-y-3 text-black">
                  {additionalServices.map((service: any, index: number) => (
                    <li key={index} className="flex justify-between items-center border-b border-gray-100 pb-3">
                      <div className="flex items-center">
                        <Checkbox
                          id={`addon-${service.id}`}
                          checked={selectedAddons.includes(service.id)}
                          onCheckedChange={() => toggleAddon(service.id)}
                          className="mr-3 border-red-400"
                        />
                        <label htmlFor={`addon-${service.id}`} className="font-bold text-base cursor-pointer">
                          {service.name}
                        </label>
                      </div>
                      <span className="font-extrabold text-red-800">{service.price}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-black">No additional services available for this event type.</p>
              )}
              <div className="mt-6 bg-red-50 p-4 rounded-lg border border-red-200">
                <p className="text-sm text-black font-bold">
                  Additional services can be added during the booking process or by contacting our event planning team.
                </p>
              </div>
              <WhatsAppButton
                onClick={() => {
                  setShowBookingForm(true)
                  // Scroll to booking form
                  setTimeout(() => {
                    document.getElementById("booking-form")?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    })
                  }, 100)
                }}
                fullWidth
                className="mt-4"
              />
            </CardContent>
          </Card>
        </div>

        {/* Booking Form Section */}
        {showBookingForm && (
          <div id="booking-form" className="mt-8 mb-6">
            <h2 className="text-2xl font-extrabold text-white mb-6">Complete Your Booking</h2>

            <BookingNotice />

            <Card
              className={`bg-white border-red-200 shadow-md mb-6 ${formErrors.location ? "error-highlight border-red-500" : ""}`}
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-red-800 text-xl font-extrabold">Select Location</CardTitle>
                <CardDescription className="text-black text-base font-bold">
                  Choose your preferred venue location
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Select onValueChange={setSelectedLocation}>
                  <SelectTrigger
                    className={`bg-red-900 border-red-800 text-white text-base font-bold ${formErrors.location ? "border-red-500 ring-2 ring-red-500" : ""}`}
                  >
                    <SelectValue placeholder="Select a location" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-red-200 text-black max-h-[300px]">
                    {locations.map((location) => (
                      <SelectItem key={location.id} value={location.id}>
                        {location.name}, {location.state}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {formErrors.location && (
                  <p className="text-red-500 text-sm mt-1 flex items-center">
                    <AlertCircle className="h-3 w-3 mr-1" />
                    Please select a location
                  </p>
                )}
              </CardContent>
            </Card>

            <Card className="bg-white border-red-200 shadow-md mb-6">
              <CardHeader className="pb-2">
                <CardTitle className="text-red-800 text-xl font-extrabold">Select Date</CardTitle>
                <CardDescription className="text-black text-base font-bold">Choose your event date</CardDescription>
              </CardHeader>
              <CardContent>
                <Input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="bg-white border-red-200 text-black"
                  min={new Date().toISOString().split("T")[0]}
                />
                <p className="mt-2 text-sm text-green-700 font-medium">
                  <Info className="h-3 w-3 inline mr-1" />
                  Only future dates are available for booking
                </p>
              </CardContent>
            </Card>

            <Card
              className={`bg-white border-red-200 shadow-md mb-6 ${formErrors.time ? "error-highlight border-red-500" : ""}`}
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-red-800 text-xl font-extrabold">Select Time</CardTitle>
                <CardDescription className="text-black text-base font-bold">
                  Choose your event start time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {timeSlots.map((time) => (
                    <Button
                      key={time}
                      variant="outline"
                      className={`border-red-300 text-black font-bold hover:bg-red-100 hover:text-red-800 ${
                        selectedTime === time ? "bg-red-100 border-red-500 text-red-800" : ""
                      }`}
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </Button>
                  ))}
                </div>
                {selectedTime && (
                  <p className="mt-4 text-center text-sm text-black font-bold">
                    Selected time: <span className="text-red-700">{selectedTime}</span>
                  </p>
                )}
                {formErrors.time && (
                  <p className="text-red-500 text-sm mt-2 flex items-center justify-center">
                    <AlertCircle className="h-3 w-3 mr-1" />
                    Please select a time slot
                  </p>
                )}
              </CardContent>
            </Card>

            <Card
              className={`bg-white border-red-200 shadow-md mb-6 ${formErrors.name || formErrors.phone ? "error-highlight border-red-500" : ""}`}
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-red-800 text-xl font-extrabold">Your Information</CardTitle>
                <CardDescription className="text-black text-base font-bold">
                  Enter your details to complete booking
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-black font-bold flex items-center">
                      Full Name <span className="text-red-500 ml-1">*</span>
                    </Label>
                    <Input
                      id="name"
                      placeholder="Enter your name"
                      className={`bg-white border-red-200 text-black placeholder:text-red-400 text-base font-medium ${formErrors.name ? "border-red-500 ring-2 ring-red-500" : ""}`}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                    {formErrors.name && (
                      <p className="text-red-500 text-sm mt-1 flex items-center">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        Please enter your name
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-black font-bold flex items-center">
                      Phone Number <span className="text-red-500 ml-1">*</span>
                    </Label>
                    <Input
                      id="phone"
                      placeholder="Enter your phone number"
                      className={`bg-white border-red-200 text-black placeholder:text-red-400 text-base font-medium ${formErrors.phone ? "border-red-500 ring-2 ring-red-500" : ""}`}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                    {formErrors.phone && (
                      <p className="text-red-500 text-sm mt-1 flex items-center">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        Please enter your phone number
                      </p>
                    )}
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg border border-red-200 mt-4">
                    <div className="flex items-start gap-2">
                      <Info className="h-5 w-5 text-red-700 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-black font-bold">
                        We will contact you to confirm your event booking details and discuss any special requirements.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <WhatsAppButton onClick={handleBookViaWhatsApp} fullWidth large />
          </div>
        )}
      </div>
    </main>
  )
}
