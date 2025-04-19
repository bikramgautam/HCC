"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Star, Clock, Users, Music, MapPin, ArrowLeft, AlertCircle, Info } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Image from "next/image"

// Import the new components
import { WhatsAppButton } from "@/app/components/whatsapp-button"
import { AddonSelector } from "@/app/components/addon-selector"
import { BookingNotice } from "@/app/components/booking-notice"

export default function LocationDetails() {
  const router = useRouter()
  const params = useParams()
  const [location, setLocation] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  // Add state for booking form
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [date, setDate] = useState<string>(new Date().toISOString().split("T")[0])
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [name, setName] = useState<string>("")
  const [phone, setPhone] = useState<string>("")
  const [eventType, setEventType] = useState<string>("")
  const [formErrors, setFormErrors] = useState<{
    eventType?: boolean
    time?: boolean
    name?: boolean
    phone?: boolean
  }>({})

  // Add state for selected addons
  const [selectedAddons, setSelectedAddons] = useState<string[]>([])

  // Define time slots
  const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"]

  // Define event types
  const eventTypes = [
    { id: "1", name: "Corporate Conference", price: "$1500" },
    { id: "2", name: "Wedding Reception", price: "$2500" },
    { id: "3", name: "Birthday Party", price: "$800" },
    { id: "4", name: "Music Concert", price: "$1200" },
    { id: "5", name: "Networking Event", price: "$600" },
    { id: "6", name: "Charity Gala", price: "$2000" },
    { id: "7", name: "Product Launch", price: "$1800" },
    { id: "8", name: "Art Exhibition", price: "$1000" },
    { id: "9", name: "Graduation Ceremony", price: "$1200" },
    { id: "10", name: "Sports Tournament", price: "$1600" },
  ]

  // Define addons
  const addons = [
    { id: "1", name: "Professional Photography", price: "$300" },
    { id: "2", name: "Catering Service", price: "$500" },
    { id: "3", name: "Decoration Package", price: "$250" },
    { id: "4", name: "Audio-Visual Equipment", price: "$200" },
  ]

  // Define detailed locations with all required properties
  const detailedLocations = [
    {
      id: "1",
      name: "New York City",
      state: "New York",
      rating: 4.9,
      reviews: 178,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
      description: "A premium venue in the heart of Manhattan with stunning city views.",
      capacity: "Up to 500 guests",
      amenities: ["Professional sound system", "Catering services", "Rooftop terrace", "Customizable lighting"],
      address: "123 Broadway, New York, NY 10007",
    },
    {
      id: "2",
      name: "Boston",
      state: "Massachusetts",
      rating: 4.8,
      reviews: 138,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
      description: "Historic venue with modern amenities in downtown Boston.",
      capacity: "Up to 350 guests",
      amenities: ["Historic architecture", "Modern AV equipment", "In-house catering", "Outdoor garden"],
      address: "45 Beacon Street, Boston, MA 02108",
    },
    {
      id: "3",
      name: "Miami",
      state: "Florida",
      rating: 4.9,
      reviews: 142,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
      description: "Beachfront venue with stunning ocean views and tropical atmosphere.",
      capacity: "Up to 400 guests",
      amenities: ["Beachfront access", "Outdoor and indoor spaces", "Tropical landscaping", "Valet parking"],
      address: "789 Ocean Drive, Miami Beach, FL 33139",
    },
    {
      id: "4",
      name: "Atlanta",
      state: "Georgia",
      rating: 4.8,
      reviews: 128,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
      description: "Modern venue in the heart of Atlanta with skyline views.",
      capacity: "Up to 300 guests",
      amenities: ["Panoramic city views", "State-of-the-art sound", "Multiple event spaces", "Dedicated staff"],
      address: "456 Peachtree Street, Atlanta, GA 30308",
    },
    {
      id: "5",
      name: "Chicago",
      state: "Illinois",
      rating: 4.8,
      reviews: 145,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
      description: "Elegant venue overlooking Lake Michigan with urban sophistication.",
      capacity: "Up to 450 guests",
      amenities: ["Lakefront views", "Grand ballroom", "Chef-inspired menus", "Luxury accommodations"],
      address: "321 Michigan Avenue, Chicago, IL 60601",
    },
    {
      id: "6",
      name: "Detroit",
      state: "Michigan",
      rating: 4.7,
      reviews: 96,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
      description: "Revitalized industrial space with urban charm and modern amenities.",
      capacity: "Up to 250 guests",
      amenities: ["Industrial architecture", "Art installations", "Flexible layout", "Parking included"],
      address: "789 Woodward Avenue, Detroit, MI 48226",
    },
    {
      id: "7",
      name: "Houston",
      state: "Texas",
      rating: 4.8,
      reviews: 143,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
      description: "Spacious venue with Texas-sized hospitality and modern luxury.",
      capacity: "Up to 600 guests",
      amenities: ["Multiple ballrooms", "Outdoor courtyard", "Southern cuisine options", "Complimentary parking"],
      address: "567 Main Street, Houston, TX 77002",
    },
    {
      id: "8",
      name: "Phoenix",
      state: "Arizona",
      rating: 4.9,
      reviews: 118,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
      description: "Desert oasis venue with mountain views and southwestern charm.",
      capacity: "Up to 350 guests",
      amenities: ["Desert gardens", "Mountain views", "Indoor/outdoor flow", "Southwestern decor"],
      address: "890 Camelback Road, Phoenix, AZ 85016",
    },
    {
      id: "9",
      name: "Los Angeles",
      state: "California",
      rating: 4.9,
      reviews: 156,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
      description: "Hollywood glamour meets modern luxury in this iconic LA venue.",
      capacity: "Up to 500 guests",
      amenities: ["Red carpet entrance", "Celebrity-inspired spaces", "Rooftop pool", "Valet service"],
      address: "123 Hollywood Boulevard, Los Angeles, CA 90028",
    },
    {
      id: "10",
      name: "San Francisco",
      state: "California",
      rating: 4.8,
      reviews: 132,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
      description: "Historic venue with Bay views and classic San Francisco architecture.",
      capacity: "Up to 300 guests",
      amenities: ["Bay views", "Historic details", "Gourmet catering", "Downtown location"],
      address: "456 Market Street, San Francisco, CA 94105",
    },
    {
      id: "11",
      name: "Seattle",
      state: "Washington",
      rating: 4.9,
      reviews: 136,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
      description: "Modern Pacific Northwest venue with waterfront views and local charm.",
      capacity: "Up to 400 guests",
      amenities: ["Waterfront location", "Local cuisine", "Rain-or-shine options", "Eco-friendly practices"],
      address: "789 Alaskan Way, Seattle, WA 98101",
    },
    {
      id: "12",
      name: "Denver",
      state: "Colorado",
      rating: 4.8,
      reviews: 112,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
      description: "Mountain-inspired venue with panoramic views and rustic elegance.",
      capacity: "Up to 350 guests",
      amenities: ["Mountain views", "Rustic-chic decor", "Outdoor fire pits", "Local craft beverages"],
      address: "321 Mountain View Road, Denver, CO 80202",
    },
    {
      id: "13",
      name: "Las Vegas",
      state: "Nevada",
      rating: 4.9,
      reviews: 152,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
      description: "Luxury venue with Vegas glamour and world-class entertainment options.",
      capacity: "Up to 800 guests",
      amenities: ["Casino access", "Celebrity chef catering", "Entertainment packages", "Luxury suites"],
      address: "567 Las Vegas Boulevard, Las Vegas, NV 89109",
    },
    {
      id: "14",
      name: "Nashville",
      state: "Tennessee",
      rating: 4.9,
      reviews: 132,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
      description: "Music-inspired venue with Southern hospitality and Nashville charm.",
      capacity: "Up to 300 guests",
      amenities: ["Live music options", "Recording studio tour", "Southern cuisine", "Whiskey tastings"],
      address: "890 Music Row, Nashville, TN 37203",
    },
    {
      id: "15",
      name: "New Orleans",
      state: "Louisiana",
      rating: 4.9,
      reviews: 124,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
      description: "Historic French Quarter venue with Creole charm and jazz atmosphere.",
      capacity: "Up to 250 guests",
      amenities: ["Courtyard space", "Jazz band options", "Creole catering", "Historic architecture"],
      address: "123 Bourbon Street, New Orleans, LA 70116",
    },
  ]

  useEffect(() => {
    // Find the location with the matching ID
    const id = params.id as string
    const foundLocation = detailedLocations.find((loc) => loc.id === id)

    if (foundLocation) {
      setLocation(foundLocation)
    } else {
      // Fallback to a default location if not found
      setLocation({
        id: id,
        name: `Location ${id}`,
        state: "United States",
        rating: 4.7,
        reviews: 85,
        image: "/placeholder.svg?height=300&width=300",
        availability: "Available today",
        description: "A premium venue with excellent facilities for all your event needs.",
        capacity: "Up to 400 guests",
        amenities: ["Professional sound system", "Catering services", "Ample parking", "Customizable lighting"],
        address: "123 Main Street, City, State 12345",
        contactPhone: "(555) 123-4567",
        contactEmail: "contact@eventbooking.com",
      })
    }

    setLoading(false)
  }, [params.id])

  const toggleAddon = (addonId: string) => {
    setSelectedAddons((prev) => (prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]))
  }

  const validateForm = () => {
    const errors = {
      eventType: !eventType,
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
      const selectedEventTypeObj = eventTypes.find((et) => et.id === eventType)

      // Calculate selected addons
      const selectedAddonsList = addons
        .filter((addon) => selectedAddons.includes(addon.id))
        .map((addon) => `${addon.name} (${addon.price})`)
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

*Location*: ${location.name}, ${location.state}
*Event Type*: ${selectedEventTypeObj ? selectedEventTypeObj.name + " (" + selectedEventTypeObj.price + ")" : "Not selected"}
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
        <p className="text-xl font-bold">Loading venue details...</p>
      </div>
    )
  }

  // Ensure we have the required properties with fallbacks
  const amenities = location?.amenities || []

  return (
    <main className="min-h-screen bg-gradient-to-b from-red-950 via-red-900 to-red-950 text-white p-4 pb-20">
      <div className="max-w-3xl mx-auto">
        <Button
          variant="default"
          className="mb-6 bg-white text-red-800 hover:bg-red-100 hover:text-red-900 font-bold px-5 py-3 text-lg shadow-lg border-2 border-red-300"
          onClick={() => router.back()}
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Locations
        </Button>

        <Card className="bg-white border-red-200 shadow-md mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="relative w-full md:w-1/3 h-60 rounded-lg overflow-hidden border-2 border-amber-400">
                <Image src={location.image || "/placeholder.svg"} alt={location.name} fill className="object-cover" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-extrabold text-red-800">{location.name}</h1>
                <p className="text-xl text-black font-bold">{location.state}</p>
                <div className="flex items-center mt-2">
                  <Star className="h-5 w-5 fill-amber-400 text-amber-400 mr-1" />
                  <span className="text-lg font-bold text-black">{location.rating}</span>
                  <span className="text-sm text-black font-medium ml-1">({location.reviews} reviews)</span>
                </div>
                <div className="flex items-center mt-2 text-sm text-green-700 font-bold">
                  <Clock className="h-4 w-4 mr-1" />
                  {location.availability}
                </div>
                <p className="mt-4 text-black">{location.description}</p>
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

        <div className="mb-6">
          <Card className="bg-white border-red-200 shadow-md">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold text-red-800 mb-4">Venue Details</h2>
              <ul className="space-y-3 text-black">
                <li className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-red-700" />
                  <span className="font-medium">Capacity: {location.capacity}</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-red-700" />
                  <span className="font-medium">Address: {location.address}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Music className="h-5 w-5 text-red-700" />
                  <span className="font-medium">Amenities:</span>
                </li>
                <ul className="pl-7 space-y-1">
                  {amenities.map((amenity: string, index: number) => (
                    <li key={index} className="text-sm list-disc">
                      {amenity}
                    </li>
                  ))}
                </ul>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Booking Form Section */}
        {showBookingForm && (
          <div id="booking-form" className="mt-8 mb-6">
            <h2 className="text-2xl font-extrabold text-white mb-6">Complete Your Booking</h2>

            <BookingNotice />

            <Card
              className={`bg-white border-red-200 shadow-md mb-6 ${formErrors.eventType ? "error-highlight border-red-500" : ""}`}
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-red-800 text-xl font-extrabold">Select Event Type</CardTitle>
                <CardDescription className="text-black text-base font-bold">
                  Choose the type of event you're planning
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Select onValueChange={setEventType}>
                  <SelectTrigger
                    className={`bg-red-900 border-red-800 text-white text-base font-bold ${formErrors.eventType ? "border-red-500 ring-2 ring-red-500" : ""}`}
                  >
                    <SelectValue placeholder="Select an event type" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-red-200 text-black max-h-[300px]">
                    {eventTypes.map((eventType) => (
                      <SelectItem key={eventType.id} value={eventType.id}>
                        {eventType.name} - {eventType.price}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {formErrors.eventType && (
                  <p className="text-red-500 text-sm mt-1 flex items-center">
                    <AlertCircle className="h-3 w-3 mr-1" />
                    Please select an event type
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

            <AddonSelector addons={addons} selectedAddons={selectedAddons} toggleAddon={toggleAddon} />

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
