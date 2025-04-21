"use client"

import { useState, useEffect, useRef } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Star,
  Clock,
  Sparkles,
  Music,
  CalendarIcon,
  Users,
  Info,
  AlertCircle,
  Building,
  Search,
  Heart,
  Rocket,
  Palette,
  GraduationCap,
  Trophy,
} from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"

export default function EventBooking() {
  const router = useRouter()
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [bookingComplete, setBookingComplete] = useState(false)
  const [showPopup, setShowPopup] = useState(false)
  const [activeTab, setActiveTab] = useState("locations")
  const dialogCloseRef = useRef<HTMLButtonElement>(null)

  const [selectedLocation, setSelectedLocation] = useState<string>("")
  const [selectedEventType, setSelectedEventType] = useState<string>("")
  const [name, setName] = useState<string>("")
  const [phone, setPhone] = useState<string>("")
  const [formErrors, setFormErrors] = useState<{
    location?: boolean
    eventType?: boolean
    time?: boolean
    name?: boolean
    phone?: boolean
  }>({})

  // Search state
  const [searchQuery, setSearchQuery] = useState("")
  const [eventTypeSearchQuery, setEventTypeSearchQuery] = useState("")

  // Show popup with a slight delay for effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  // Replace the existing locations array with this reduced list of 15 locations
  const locations = [
    // Northeast
    {
      id: 1,
      name: "New York City",
      state: "New York",
      rating: 4.9,
      reviews: 178,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
    },
    {
      id: 2,
      name: "Boston",
      state: "Massachusetts",
      rating: 4.8,
      reviews: 138,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
    },
    // Southeast
    {
      id: 3,
      name: "Miami",
      state: "Florida",
      rating: 4.9,
      reviews: 142,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
    },
    {
      id: 4,
      name: "Atlanta",
      state: "Georgia",
      rating: 4.8,
      reviews: 128,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
    },
    // Midwest
    {
      id: 5,
      name: "Chicago",
      state: "Illinois",
      rating: 4.8,
      reviews: 145,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
    },
    {
      id: 6,
      name: "Detroit",
      state: "Michigan",
      rating: 4.7,
      reviews: 96,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
    },
    // Southwest
    {
      id: 7,
      name: "Houston",
      state: "Texas",
      rating: 4.8,
      reviews: 143,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
    },
    {
      id: 8,
      name: "Phoenix",
      state: "Arizona",
      rating: 4.9,
      reviews: 118,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
    },
    // West Coast
    {
      id: 9,
      name: "Los Angeles",
      state: "California",
      rating: 4.9,
      reviews: 156,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
    },
    {
      id: 10,
      name: "San Francisco",
      state: "California",
      rating: 4.8,
      reviews: 132,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
    },
    {
      id: 11,
      name: "Seattle",
      state: "Washington",
      rating: 4.9,
      reviews: 136,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
    },
    // Mountain Region
    {
      id: 12,
      name: "Denver",
      state: "Colorado",
      rating: 4.8,
      reviews: 112,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
    },
    // Other Notable Cities
    {
      id: 13,
      name: "Las Vegas",
      state: "Nevada",
      rating: 4.9,
      reviews: 152,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
    },
    {
      id: 14,
      name: "Nashville",
      state: "Tennessee",
      rating: 4.9,
      reviews: 132,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available tomorrow",
    },
    {
      id: 15,
      name: "New Orleans",
      state: "Louisiana",
      rating: 4.9,
      reviews: 124,
      image: "/placeholder.svg?height=300&width=300",
      availability: "Available today",
    },
  ]

  // Replace the existing eventTypes array with this expanded list of 10 event types
  const eventTypes = [
    {
      id: 1,
      name: "Corporate Conference",
      duration: "Full day",
      price: "$1500",
      icon: <Building className="h-5 w-5" />,
    },
    {
      id: 2,
      name: "Wedding Reception",
      duration: "6 hours",
      price: "$2500",
      icon: <Star className="h-5 w-5" />,
    },
    {
      id: 3,
      name: "Birthday Party",
      duration: "4 hours",
      price: "$800",
      icon: <Sparkles className="h-5 w-5" />,
    },
    {
      id: 4,
      name: "Music Concert",
      duration: "3 hours",
      price: "$1200",
      icon: <Music className="h-5 w-5" />,
    },
    {
      id: 5,
      name: "Networking Event",
      duration: "2 hours",
      price: "$600",
      icon: <Users className="h-5 w-5" />,
    },
    {
      id: 6,
      name: "Charity Gala",
      duration: "5 hours",
      price: "$2000",
      icon: <Heart className="h-5 w-5" />,
    },
    {
      id: 7,
      name: "Product Launch",
      duration: "3 hours",
      price: "$1800",
      icon: <Rocket className="h-5 w-5" />,
    },
    {
      id: 8,
      name: "Art Exhibition",
      duration: "Full day",
      price: "$1000",
      icon: <Palette className="h-5 w-5" />,
    },
    {
      id: 9,
      name: "Graduation Ceremony",
      duration: "4 hours",
      price: "$1200",
      icon: <GraduationCap className="h-5 w-5" />,
    },
    {
      id: 10,
      name: "Sports Tournament",
      duration: "Full day",
      price: "$1600",
      icon: <Trophy className="h-5 w-5" />,
    },
  ]

  const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"]

  const navigateToBooking = () => {
    setActiveTab("booking")
  }

  const validateForm = () => {
    const errors = {
      location: !selectedLocation,
      eventType: !selectedEventType,
      time: !selectedTime,
      name: !name.trim(),
      phone: !phone.trim(),
    }

    setFormErrors(errors)

    // Return true if no errors (all fields are filled)
    return !Object.values(errors).some((error) => error)
  }

  const handleBooking = () => {
    if (validateForm()) {
      const selectedLocationObj = locations.find((a) => a.id.toString() === selectedLocation)
      const selectedEventTypeObj = eventTypes.find((s) => s.id.toString() === selectedEventType)

      const formattedDate = date
        ? date.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })
        : "Not selected"

      const message = `
Hi, I'd like to book an event with the following details:

*Location*: ${selectedLocationObj ? selectedLocationObj.name + ", " + selectedLocationObj.state : "Not selected"}
*Event Type*: ${selectedEventTypeObj ? selectedEventTypeObj.name : "Not selected"}
*Date*: ${formattedDate}
*Time*: ${selectedTime || "Not selected"}
*Name*: ${name}
*Phone*: ${phone}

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

  // Navigate to location details page
  const navigateToLocationDetails = (locationId: number) => {
    router.push(`/locations/${locationId}`)
  }

  // Navigate to event type details page
  const navigateToEventTypeDetails = (eventTypeId: number) => {
    router.push(`/event-types/${eventTypeId}`)
  }

  // Filter locations based on search query
  const filteredLocations = locations.filter(
    (location) =>
      location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      location.state.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  // Filter event types based on search query
  const filteredEventTypes = eventTypes.filter(
    (eventType) =>
      eventType.name.toLowerCase().includes(eventTypeSearchQuery.toLowerCase()) ||
      eventType.duration.toLowerCase().includes(eventTypeSearchQuery.toLowerCase()),
  )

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
          Event Booking
        </h1>
        <p className="text-center text-white font-bold mb-8 text-lg">
          Book your next event at premium venues across the USA
        </p>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-red-900 rounded-lg mb-6 sticky top-0 z-10">
            <TabsTrigger value="locations" className="text-base font-bold text-white">
              Locations
            </TabsTrigger>
            <TabsTrigger value="eventTypes" className="text-base font-bold text-white">
              Event Types
            </TabsTrigger>
            <TabsTrigger id="booking-tab" value="booking" className="text-base font-bold text-white">
              Book Now
            </TabsTrigger>
          </TabsList>

          <TabsContent value="locations" className="space-y-4">
            {/* Search input */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-red-800" />
              <Input
                type="text"
                placeholder="Search by city or state..."
                className="pl-10 bg-white border-red-200 text-black placeholder:text-red-400 text-base font-medium"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button
                size="sm"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-red-700 hover:bg-red-800 text-white font-bold"
                onClick={() => setSearchQuery(searchQuery)}
              >
                Search
              </Button>
            </div>

            {/* Display message when no results found */}
            {filteredLocations.length === 0 && (
              <div className="bg-white p-4 rounded-lg text-center">
                <p className="text-black font-bold">No locations found matching "{searchQuery}"</p>
                <Button
                  variant="outline"
                  className="mt-2 border-red-500 text-red-700 hover:bg-red-100 font-bold"
                  onClick={() => setSearchQuery("")}
                >
                  Clear Search
                </Button>
              </div>
            )}

            {/* Scrollable locations list */}
            <div className="max-h-[400px] overflow-y-auto pr-1 space-y-4">
              {filteredLocations.map((location) => (
                <Card key={location.id} className="bg-white border-red-200 shadow-md">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-amber-400">
                        <Image
                          src={location.image || "/placeholder.svg"}
                          alt={location.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-extrabold text-xl text-black">{location.name}</h3>
                        <p className="text-base text-black font-bold">{location.state}</p>
                        <div className="flex items-center mt-1">
                          <Star className="h-4 w-4 fill-amber-400 text-amber-400 mr-1" />
                          <span className="text-sm font-bold text-black">{location.rating}</span>
                          <span className="text-xs text-black font-medium ml-1">({location.reviews} reviews)</span>
                        </div>
                        <div className="flex items-center mt-1 text-xs text-green-700 font-bold">
                          <Clock className="h-3 w-3 mr-1" />
                          {location.availability}
                        </div>
                      </div>
                      <Button
                        size="sm"
                        className="bg-red-700 hover:bg-red-800 text-white font-bold"
                        onClick={() => navigateToLocationDetails(location.id)}
                      >
                        View Venue
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="eventTypes" className="space-y-4">
            {/* Search input */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-red-800" />
              <Input
                type="text"
                placeholder="Search by event type..."
                className="pl-10 bg-white border-red-200 text-black placeholder:text-red-400 text-base font-medium"
                value={eventTypeSearchQuery}
                onChange={(e) => setEventTypeSearchQuery(e.target.value)}
              />
              <Button
                size="sm"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-red-700 hover:bg-red-800 text-white font-bold"
                onClick={() => setEventTypeSearchQuery(eventTypeSearchQuery)}
              >
                Search
              </Button>
            </div>

            {/* Display message when no results found */}
            {filteredEventTypes.length === 0 && (
              <div className="bg-white p-4 rounded-lg text-center">
                <p className="text-black font-bold">No event types found matching "{eventTypeSearchQuery}"</p>
                <Button
                  variant="outline"
                  className="mt-2 border-red-500 text-red-700 hover:bg-red-100 font-bold"
                  onClick={() => setEventTypeSearchQuery("")}
                >
                  Clear Search
                </Button>
              </div>
            )}

            {/* Scrollable event types list */}
            <div className="max-h-[400px] overflow-y-auto pr-1 space-y-4">
              {filteredEventTypes.map((eventType) => (
                <Card key={eventType.id} className="bg-white border-red-200 shadow-md">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-red-900 flex items-center justify-center text-white">
                        {eventType.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-extrabold text-lg text-black">{eventType.name}</h3>
                        <div className="flex items-center text-base text-black font-bold">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>{eventType.duration}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-extrabold text-red-800">{eventType.price}</div>
                        <Button
                          size="sm"
                          variant="outline"
                          className="mt-1 border-red-500 text-red-700 hover:bg-red-100 font-bold"
                          onClick={() => navigateToEventTypeDetails(eventType.id)}
                        >
                          Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="booking" id="booking-tab" className="relative">
            {/* Scrollable booking form container */}
            <div className="max-h-[500px] overflow-y-auto pr-1 space-y-6 pb-4">
              <Card
                className={`bg-white border-red-200 shadow-md ${formErrors.location ? "error-highlight border-red-500" : ""}`}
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
                        <SelectItem key={location.id} value={location.id.toString()}>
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

              <Card
                className={`bg-white border-red-200 shadow-md ${formErrors.eventType ? "error-highlight border-red-500" : ""}`}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-red-800 text-xl font-extrabold">Select Event Type</CardTitle>
                  <CardDescription className="text-black text-base font-bold">
                    Choose the type of event you're planning
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Select onValueChange={setSelectedEventType}>
                    <SelectTrigger
                      className={`bg-red-900 border-red-800 text-white text-base font-bold ${formErrors.eventType ? "border-red-500 ring-2 ring-red-500" : ""}`}
                    >
                      <SelectValue placeholder="Select an event type" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-red-200 text-black max-h-[300px]">
                      {eventTypes.map((eventType) => (
                        <SelectItem key={eventType.id} value={eventType.id.toString()}>
                          {eventType.name} - {eventType.duration} - {eventType.price}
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

              <Card className="bg-white border-red-200 shadow-md">
                <CardHeader className="pb-2">
                  <CardTitle className="text-red-800 text-xl font-extrabold">Select Date</CardTitle>
                  <CardDescription className="text-black text-base font-bold">Choose your event date</CardDescription>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={{ before: new Date() }}
                    className="bg-white rounded-md border-red-200 text-black"
                  />
                </CardContent>
              </Card>

              <Card
                className={`bg-white border-red-200 shadow-md ${formErrors.time ? "error-highlight border-red-500" : ""}`}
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
                className={`bg-white border-red-200 shadow-md ${formErrors.name || formErrors.phone ? "error-highlight border-red-500" : ""}`}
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
                          We will contact you to confirm your event booking details and discuss any special
                          requirements.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sticky booking button at the bottom */}
            <div className="sticky bottom-0 pt-4 bg-gradient-to-t from-red-950 to-transparent">
              <Dialog open={bookingComplete} onOpenChange={setBookingComplete}>
                <Button
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 text-xl flex items-center justify-center gap-2"
                  onClick={handleBooking}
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
                      Your event has been scheduled
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                      <p className="text-center text-sm text-black font-bold mb-2">
                        We've sent your booking request to our event planning team. They will contact you shortly.
                      </p>
                      <div className="flex justify-center">
                        <CalendarIcon className="h-16 w-16 text-red-600" />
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
