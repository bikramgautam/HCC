"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  CalendarIcon,
  Share2,
  MapPin,
  Sparkles,
  Heart,
  Info,
  CheckCircle,
  Clock,
  Star,
  Zap,
  Award,
  Shield,
  Brain,
  RefreshCw,
  AlertCircle,
  ChevronRight,
  ChevronLeft,
  Search,
  X,
} from "lucide-react"
import { format } from "date-fns"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { Alert, AlertDescription } from "@/components/ui/alert"

// Import ML compatibility model
import MLModel from "./ml-compatibility-model"
import { countries, nepalDistricts, majorCities, getFormattedLocation, getCountryFlag } from "./location-data"

// Vedic astrology data
const nakshatra = [
  "Ashwini",
  "Bharani",
  "Krittika",
  "Rohini",
  "Mrigashira",
  "Ardra",
  "Punarvasu",
  "Pushya",
  "Ashlesha",
  "Magha",
  "Purva Phalguni",
  "Uttara Phalguni",
  "Hasta",
  "Chitra",
  "Swati",
  "Vishakha",
  "Anuradha",
  "Jyeshtha",
  "Mula",
  "Purva Ashadha",
  "Uttara Ashadha",
  "Shravana",
  "Dhanishta",
  "Shatabhisha",
  "Purva Bhadrapada",
  "Uttara Bhadrapada",
  "Revati",
]

// Nakshatra lords (ruling planets)
const nakshatraLords = [
  "Ketu", // Ashwini
  "Venus", // Bharani
  "Sun", // Krittika
  "Moon", // Rohini
  "Mars", // Mrigashira
  "Rahu", // Ardra
  "Jupiter", // Punarvasu
  "Saturn", // Pushya
  "Mercury", // Ashlesha
  "Ketu", // Magha
  "Venus", // Purva Phalguni
  "Sun", // Uttara Phalguni
  "Moon", // Hasta
  "Mars", // Chitra
  "Rahu", // Swati
  "Jupiter", // Vishakha
  "Saturn", // Anuradha
  "Mercury", // Jyeshtha
  "Ketu", // Mula
  "Venus", // Purva Ashadha
  "Sun", // Uttara Ashadha
  "Moon", // Shravana
  "Mars", // Dhanishta
  "Rahu", // Shatabhisha
  "Jupiter", // Purva Bhadrapada
  "Saturn", // Uttara Bhadrapada
  "Mercury", // Revati
]

// Nakshatra degrees (each nakshatra spans 13°20' of the zodiac)
const nakshatraDegrees = nakshatra.map((_, index) => index * (360 / 27))

const rashis = [
  "Aries (Mesha)",
  "Taurus (Vrishabha)",
  "Gemini (Mithuna)",
  "Cancer (Karka)",
  "Leo (Simha)",
  "Virgo (Kanya)",
  "Libra (Tula)",
  "Scorpio (Vrishchika)",
  "Sagittarius (Dhanu)",
  "Capricorn (Makara)",
  "Aquarius (Kumbha)",
  "Pisces (Meena)",
]

// Rashi lords (ruling planets)
const rashiLords = [
  "Mars", // Aries
  "Venus", // Taurus
  "Mercury", // Gemini
  "Moon", // Cancer
  "Sun", // Leo
  "Mercury", // Virgo
  "Venus", // Libra
  "Mars", // Scorpio
  "Jupiter", // Sagittarius
  "Saturn", // Capricorn
  "Saturn", // Aquarius
  "Jupiter", // Pisces
]

const ganas = ["Deva (Divine)", "Manushya (Human)", "Rakshasa (Demon)"]

// Mapping for Gana compatibility
const ganaCompatibility = {
  "Deva (Divine)": { "Deva (Divine)": 6, "Manushya (Human)": 5, "Rakshasa (Demon)": 1 },
  "Manushya (Human)": { "Deva (Divine)": 5, "Manushya (Human)": 6, "Rakshasa (Demon)": 3 },
  "Rakshasa (Demon)": { "Deva (Divine)": 1, "Manushya (Human)": 3, "Rakshasa (Demon)": 6 },
}

// Mapping for Rashi compatibility (Bhakoot)
const bhakootCompatibility = [
  [7, 5, 6, 1, 3, 4, 5, 0, 7, 4, 5, 2], // Aries
  [5, 7, 2, 6, 1, 3, 4, 5, 0, 7, 4, 5], // Taurus
  [6, 2, 7, 5, 6, 1, 3, 4, 5, 0, 7, 4], // Gemini
  [1, 6, 5, 7, 2, 6, 1, 3, 4, 5, 0, 7], // Cancer
  [3, 1, 6, 2, 7, 5, 6, 1, 3, 4, 5, 0], // Leo
  [4, 3, 1, 6, 5, 7, 2, 6, 1, 3, 4, 5], // Virgo
  [5, 4, 3, 1, 6, 2, 7, 5, 6, 1, 3, 4], // Libra
  [0, 5, 4, 3, 1, 6, 5, 7, 2, 6, 1, 3], // Scorpio
  [7, 0, 5, 4, 3, 1, 6, 2, 7, 5, 6, 1], // Sagittarius
  [4, 7, 0, 5, 4, 3, 1, 6, 5, 7, 2, 6], // Capricorn
  [5, 4, 7, 0, 5, 4, 3, 1, 6, 2, 7, 5], // Aquarius
  [2, 5, 4, 7, 0, 5, 4, 3, 1, 6, 5, 7], // Pisces
]

// Mapping for Nakshatras compatibility (Tara)
const taraCompatibility = [
  [3, 1, 2, 3, 0, 1, 2, 3, 0], // 1, 10, 19
  [0, 1, 2, 3, 0, 1, 2, 3, 0], // 2, 11, 20
  [1, 2, 3, 0, 1, 2, 3, 0, 1], // 3, 12, 21
  [2, 3, 0, 1, 2, 3, 0, 1, 2], // 4, 13, 22
  [3, 0, 1, 2, 3, 0, 1, 2, 3], // 5, 14, 23
  [0, 1, 2, 3, 0, 1, 2, 3, 0], // 6, 15, 24
  [1, 2, 3, 0, 1, 2, 3, 0, 1], // 7, 16, 25
  [2, 3, 0, 1, 2, 3, 0, 1, 2], // 8, 17, 26
  [3, 0, 1, 2, 3, 0, 1, 2, 3], // 9, 18, 27
]

// Yoni (Animal) compatibility
const yoniGroups = [
  "Horse", // Ashwini
  "Elephant", // Bharani
  "Sheep", // Krittika
  "Serpent", // Rohini
  "Serpent", // Mrigashira
  "Dog", // Ardra
  "Cat", // Punarvasu
  "Sheep", // Pushya
  "Cat", // Ashlesha
  "Rat", // Magha
  "Rat", // Purva Phalguni
  "Cow", // Uttara Phalguni
  "Buffalo", // Hasta
  "Tiger", // Chitra
  "Buffalo", // Swati
  "Tiger", // Vishakha
  "Deer", // Anuradha
  "Deer", // Jyeshtha
  "Dog", // Mula
  "Monkey", // Purva Ashadha
  "Monkey", // Uttara Ashadha
  "Lion", // Shravana
  "Lion", // Dhanishta
  "Horse", // Shatabhisha
  "Cow", // Purva Bhadrapada
  "Elephant", // Uttara Bhadrapada
  "Elephant", // Revati
]

// Yoni compatibility matrix (simplified)
const yoniCompatibility: Record<string, Record<string, number>> = {
  Horse: {
    Horse: 4,
    Elephant: 3,
    Sheep: 2,
    Serpent: 1,
    Dog: 2,
    Cat: 2,
    Rat: 1,
    Cow: 3,
    Buffalo: 2,
    Tiger: 1,
    Deer: 2,
    Monkey: 2,
    Lion: 3,
  },
  Elephant: {
    Horse: 3,
    Elephant: 4,
    Sheep: 2,
    Serpent: 1,
    Dog: 1,
    Cat: 2,
    Rat: 1,
    Cow: 3,
    Buffalo: 3,
    Tiger: 1,
    Deer: 2,
    Monkey: 2,
    Lion: 2,
  },
  Sheep: {
    Horse: 2,
    Elephant: 2,
    Sheep: 4,
    Serpent: 1,
    Dog: 2,
    Cat: 3,
    Rat: 2,
    Cow: 3,
    Buffalo: 2,
    Tiger: 1,
    Deer: 3,
    Monkey: 2,
    Lion: 1,
  },
  Serpent: {
    Horse: 1,
    Elephant: 1,
    Sheep: 1,
    Serpent: 4,
    Dog: 1,
    Cat: 2,
    Rat: 3,
    Cow: 1,
    Buffalo: 1,
    Tiger: 2,
    Deer: 2,
    Monkey: 2,
    Lion: 1,
  },
  Dog: {
    Horse: 2,
    Elephant: 1,
    Sheep: 2,
    Serpent: 1,
    Dog: 4,
    Cat: 1,
    Rat: 2,
    Cow: 2,
    Buffalo: 2,
    Tiger: 2,
    Deer: 3,
    Monkey: 3,
    Lion: 2,
  },
  Cat: {
    Horse: 2,
    Elephant: 2,
    Sheep: 3,
    Serpent: 2,
    Dog: 1,
    Cat: 4,
    Rat: 1,
    Cow: 3,
    Buffalo: 3,
    Tiger: 2,
    Deer: 2,
    Monkey: 2,
    Lion: 2,
  },
  Rat: {
    Horse: 1,
    Elephant: 1,
    Sheep: 2,
    Serpent: 3,
    Dog: 2,
    Cat: 1,
    Rat: 4,
    Cow: 1,
    Buffalo: 1,
    Tiger: 1,
    Deer: 2,
    Monkey: 3,
    Lion: 1,
  },
  Cow: {
    Horse: 3,
    Elephant: 3,
    Sheep: 3,
    Serpent: 1,
    Dog: 2,
    Cat: 3,
    Rat: 1,
    Cow: 4,
    Buffalo: 4,
    Tiger: 1,
    Deer: 3,
    Monkey: 2,
    Lion: 2,
  },
  Buffalo: {
    Horse: 2,
    Elephant: 3,
    Sheep: 2,
    Serpent: 1,
    Dog: 2,
    Cat: 3,
    Rat: 1,
    Cow: 4,
    Buffalo: 4,
    Tiger: 1,
    Deer: 2,
    Monkey: 2,
    Lion: 2,
  },
  Tiger: {
    Horse: 1,
    Elephant: 1,
    Sheep: 1,
    Serpent: 2,
    Dog: 2,
    Cat: 2,
    Rat: 1,
    Cow: 1,
    Buffalo: 1,
    Tiger: 4,
    Deer: 1,
    Monkey: 2,
    Lion: 3,
  },
  Deer: {
    Horse: 2,
    Elephant: 2,
    Sheep: 3,
    Serpent: 2,
    Dog: 3,
    Cat: 2,
    Rat: 2,
    Cow: 3,
    Buffalo: 2,
    Tiger: 1,
    Deer: 4,
    Monkey: 3,
    Lion: 1,
  },
  Monkey: {
    Horse: 2,
    Elephant: 2,
    Sheep: 2,
    Serpent: 2,
    Dog: 3,
    Cat: 2,
    Rat: 3,
    Cow: 2,
    Buffalo: 2,
    Tiger: 2,
    Deer: 3,
    Monkey: 4,
    Lion: 2,
  },
  Lion: {
    Horse: 3,
    Elephant: 2,
    Sheep: 1,
    Serpent: 1,
    Dog: 2,
    Cat: 2,
    Rat: 1,
    Cow: 2,
    Buffalo: 2,
    Tiger: 3,
    Deer: 1,
    Monkey: 2,
    Lion: 4,
  },
}

// Nadi compatibility
const nadiCompatibility = (bride: number, groom: number) => {
  // Same nadi group is incompatible (0 points)
  // Different nadi groups are compatible (8 points)
  const brideNadi = Math.floor((bride % 9) / 3) // 0, 1, or 2
  const groomNadi = Math.floor((groom % 9) / 3) // 0, 1, or 2

  return brideNadi !== groomNadi ? 8 : 0
}

// Dark saffron color: #C13E10
const DARK_SAFFRON = "#C13E10"
const DARKER_SAFFRON = "#A32F00"
const BUTTON_COLOR = "#8B2500"

// Two-step location selection component
function LocationSelector({
  value,
  onChange,
  placeholder,
}: {
  value: string
  onChange: (value: string, lat?: number, lng?: number) => void
  placeholder: string
}) {
  const [showDropdown, setShowDropdown] = useState(false)
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [step, setStep] = useState<"country" | "location">("country")
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Handle clicks outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowDropdown(false)
        setStep("country")
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Filter countries based on search term
  const filteredCountries = searchTerm
    ? countries.filter((country) => country.name.toLowerCase().includes(searchTerm.toLowerCase()))
    : countries

  // Get locations based on selected country
  const getLocations = () => {
    if (!selectedCountry) return []

    if (selectedCountry === "NP") {
      // For Nepal, show districts grouped by province
      const provinces = [...new Set(nepalDistricts.map((district) => district.province))]

      return provinces
        .map((province) => {
          const districtsInProvince = nepalDistricts.filter((district) => district.province === province)

          return {
            province,
            districts: searchTerm
              ? districtsInProvince.filter((district) => district.name.toLowerCase().includes(searchTerm.toLowerCase()))
              : districtsInProvince,
          }
        })
        .filter((group) => group.districts.length > 0)
    } else {
      // For other countries, show major cities
      const cities = majorCities[selectedCountry as keyof typeof majorCities] || []

      return searchTerm ? cities.filter((city) => city.name.toLowerCase().includes(searchTerm.toLowerCase())) : cities
    }
  }

  // Handle country selection
  const handleSelectCountry = (countryCode: string) => {
    setSelectedCountry(countryCode)
    setStep("location")
    setSearchTerm("")
  }

  // Handle location selection
  const handleSelectLocation = (location: any) => {
    const country = countries.find((c) => c.code === selectedCountry)

    if (!country) return

    let formattedLocation = ""
    let lat = 0
    let lng = 0

    if (selectedCountry === "NP") {
      // For Nepal districts
      formattedLocation = getFormattedLocation("Nepal", location.name, location.province)
      lat = location.lat
      lng = location.lng
    } else {
      // For other countries' cities
      formattedLocation = getFormattedLocation(country.name, location.name, location.state)
      lat = location.lat
      lng = location.lng
    }

    onChange(formattedLocation, lat, lng)
    setShowDropdown(false)
    setStep("country")
    setSelectedCountry(null)
  }

  // Go back to country selection
  const handleBackToCountries = () => {
    setStep("country")
    setSelectedCountry(null)
    setSearchTerm("")
  }

  return (
    <div className="relative" ref={containerRef}>
      {/* Selected Location Display */}
      <div
        className={`flex items-center gap-2 px-3 py-2 border rounded-md ${
          showDropdown ? "border-[#C13E10] ring-2 ring-orange-100" : "border-orange-200"
        }`}
        onClick={() => {
          setShowDropdown(true)
          setTimeout(() => inputRef.current?.focus(), 10)
        }}
      >
        {value ? (
          <div className="flex items-center gap-2 flex-1 overflow-hidden">
            <span className="text-lg flex-shrink-0">
              {value.includes("Nepal")
                ? "🇳🇵"
                : value.includes("India")
                  ? "🇮🇳"
                  : value.includes("United States")
                    ? "🇺🇸"
                    : value.includes("United Kingdom")
                      ? "🇬🇧"
                      : "🌍"}
            </span>
            <span className="truncate">{value}</span>
          </div>
        ) : (
          <>
            <MapPin className="h-4 w-4 text-[#C13E10] flex-shrink-0" />
            <span className="text-muted-foreground">{placeholder}</span>
          </>
        )}
        <Search className="h-4 w-4 text-[#C13E10] ml-auto flex-shrink-0" />
      </div>

      {/* Location Info */}
      {value && (
        <div className="mt-1.5 flex items-center gap-1.5 text-xs">
          <span
            className={`px-1.5 py-0.5 rounded ${
              value.includes("Nepal")
                ? "bg-orange-100 text-orange-800"
                : value.includes("India")
                  ? "bg-blue-100 text-blue-800"
                  : "bg-gray-100 text-gray-800"
            }`}
          >
            {value.includes("Nepal")
              ? "🇳🇵 Nepal"
              : value.includes("India")
                ? "🇮🇳 India"
                : value.includes("United States")
                  ? "🇺🇸 USA"
                  : value.includes("United Kingdom")
                    ? "🇬🇧 UK"
                    : "International"}
          </span>
        </div>
      )}

      {/* Dropdown */}
      {showDropdown && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-orange-200 rounded-md shadow-lg">
          {/* Search Input */}
          <div className="p-2 border-b border-orange-100">
            <div className="flex items-center gap-2 px-2 py-1.5 bg-orange-50 rounded-md">
              <Search className="h-4 w-4 text-[#C13E10]" />
              <input
                ref={inputRef}
                type="text"
                placeholder={
                  step === "country"
                    ? "Search country..."
                    : selectedCountry === "NP"
                      ? "Search district..."
                      : "Search city..."
                }
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent border-0 outline-none text-sm"
                autoComplete="off"
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm("")} className="text-gray-400 hover:text-gray-600">
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Header with back button for location step */}
          {step === "location" && (
            <div className="px-3 py-2 border-b border-orange-100 flex items-center">
              <button
                onClick={handleBackToCountries}
                className="flex items-center text-sm text-[#C13E10] hover:text-orange-700"
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Back to Countries
              </button>
              <div className="ml-auto flex items-center">
                <span className="text-base mr-1">{getCountryFlag(selectedCountry || "")}</span>
                <span className="text-sm font-medium">{countries.find((c) => c.code === selectedCountry)?.name}</span>
              </div>
            </div>
          )}

          {/* Results */}
          <div className="max-h-[280px] overflow-y-auto">
            {step === "country" ? (
              // Country Selection
              <div>
                {filteredCountries.length > 0 ? (
                  filteredCountries.map((country) => (
                    <button
                      key={country.code}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-orange-50 transition-colors"
                      onClick={() => handleSelectCountry(country.code)}
                    >
                      <div className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-full bg-orange-100 text-base">
                        {country.flag}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">{country.name}</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </button>
                  ))
                ) : (
                  <div className="p-4 text-center">
                    <p className="text-sm text-gray-500">No countries found. Try a different search term.</p>
                  </div>
                )}
              </div>
            ) : (
              // Location Selection
              <div>
                {selectedCountry === "NP" ? (
                  // Nepal Districts by Province
                  <div>
                    {getLocations().length > 0 ? (
                      getLocations().map((provinceGroup: any) => (
                        <div key={provinceGroup.province}>
                          <div className="px-4 py-1.5 bg-gray-50 border-y border-gray-100">
                            <p className="text-xs font-medium text-gray-500">{provinceGroup.province}</p>
                          </div>
                          {provinceGroup.districts.map((district: any) => (
                            <button
                              key={district.id}
                              className="w-full flex items-start gap-3 px-4 py-2 text-left hover:bg-orange-50 transition-colors"
                              onClick={() => handleSelectLocation(district)}
                            >
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900">{district.name}</p>
                                <p className="text-xs text-gray-500">{district.province}, Nepal</p>
                              </div>
                            </button>
                          ))}
                        </div>
                      ))
                    ) : (
                      <div className="p-4 text-center">
                        <p className="text-sm text-gray-500">No districts found. Try a different search term.</p>
                      </div>
                    )}
                  </div>
                ) : (
                  // Other Countries' Cities
                  <div>
                    {getLocations().length > 0 ? (
                      getLocations().map((city: any) => (
                        <button
                          key={city.id}
                          className="w-full flex items-start gap-3 px-4 py-2.5 text-left hover:bg-orange-50 transition-colors"
                          onClick={() => handleSelectLocation(city)}
                        >
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900">{city.name}</p>
                            <p className="text-xs text-gray-500">
                              {city.state}, {countries.find((c) => c.code === selectedCountry)?.name}
                            </p>
                          </div>
                        </button>
                      ))
                    ) : (
                      <div className="p-4 text-center">
                        <p className="text-sm text-gray-500">
                          {majorCities[selectedCountry as keyof typeof majorCities]
                            ? "No cities found. Try a different search term."
                            : "No data available for this country."}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// Animated sparkle component for visual appeal
function Sparkle({ size = 20, color = "#FFD700", style = {} }) {
  return (
    <div
      className="absolute animate-pulse"
      style={{
        width: size,
        height: size,
        ...style,
      }}
    >
      <Sparkles size={size} color={color} />
    </div>
  )
}

// Feature card component for the "Why Choose Us" section
function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <Card className="border-orange-200 hover:border-[#C13E10] transition-all duration-300 hover:shadow-md">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          <div className="mt-1 bg-orange-100 p-2 rounded-full text-[#C13E10]">{icon}</div>
          <div>
            <h3 className="font-medium text-lg text-[#C13E10] mb-2">{title}</h3>
            <p className="text-gray-600 text-sm">{description}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Step card component for the "How It Works" section
function StepCard({ number, title, description }: { number: number; title: string; description: string }) {
  return (
    <div className="flex items-start space-x-4">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#C13E10] text-white flex items-center justify-center font-bold text-lg">
        {number}
      </div>
      <div>
        <h3 className="font-medium text-lg text-[#C13E10] mb-1">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  )
}

export default function MatchingFeature() {
  // Basic information
  const [brideName, setBrideName] = useState("")
  const [groomName, setGroomName] = useState("")

  // Birth details
  const [brideBirthDate, setBrideBirthDate] = useState<Date>()
  const [groomBirthDate, setGroomBirthDate] = useState<Date>()
  const [brideBirthTime, setBrideBirthTime] = useState("")
  const [groomBirthTime, setGroomBirthTime] = useState("")

  // Location details with coordinates
  const [brideBirthPlace, setBrideBirthPlace] = useState("")
  const [brideLat, setBrideLat] = useState<number | undefined>()
  const [brideLng, setBrideLng] = useState<number | undefined>()

  const [groomBirthPlace, setGroomBirthPlace] = useState("")
  const [groomLat, setGroomLat] = useState<number | undefined>()
  const [groomLng, setGroomLng] = useState<number | undefined>()

  // Astrological details
  const [brideRashi, setBrideRashi] = useState("")
  const [groomRashi, setGroomRashi] = useState("")

  // Date format
  const dateFormat = "dd MMMM yyyy" // Fixed date format

  // Results
  interface MatchResult {
    percentage: number
    totalScore: number
    details: {
      varna: { score: number; maxScore: number }
      vashya: { score: number; maxScore: number }
      tara: { score: number; maxScore: number }
      yoni: { score: number; maxScore: number }
      grahaMaitri: { score: number; maxScore: number }
      gana: { score: number; maxScore: number }
      bhakoot: { score: number; maxScore: number }
      nadi: { score: number; maxScore: number }
    }
    nameCompatibility?: number
    planetaryStrengths?: {
      bride: number
      groom: number
    }
    successProbability?: number
    brideNakshatra?: string
    groomNakshatra?: string
    brideGana?: string
    groomGana?: string
    brideYoni?: string
    groomYoni?: string
    brideLord?: string
    groomLord?: string
    brideDetails?: any
    groomDetails?: any
    aiEnhanced?: boolean
  }
  
  const [matchResult, setMatchResult] = useState<MatchResult | null>(null)
  const [activeTab, setActiveTab] = useState("basic")

  // Animation state
  const [isAnimating, setIsAnimating] = useState(false)

  // AI model state
  const [useAI, setUseAI] = useState(true)

  // Calculate astronomical position based on date, time and location
  const calculateAstronomicalPosition = (birthDate: Date, birthTime: string, birthPlace: string) => {
    if (!birthDate) return 0

    // Parse birth time
    let hours = 0
    let minutes = 0
    if (birthTime) {
      const [hoursStr, minutesStr] = birthTime.split(":")
      hours = Number.parseInt(hoursStr, 10) || 0
      minutes = Number.parseInt(minutesStr, 10) || 0
    }

    // Calculate Julian day number for the birth date and time
    const year = birthDate.getFullYear()
    const month = birthDate.getMonth() + 1
    const day = birthDate.getDate()

    // Julian day calculation (Astronomical Algorithms by Jean Meeus)
    let jd = 0
    const y = year
    const m = month <= 2 ? month + 12 : month
    const d = day + (hours + minutes / 60.0) / 24.0

    // For Gregorian calendar (after Oct 15, 1582)
    const a = Math.floor(y / 100)
    const b = 2 - a + Math.floor(a / 4)

    jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + b - 1524.5

    // Calculate sidereal time at Greenwich
    const T = (jd - 2451545.0) / 36525
    const theta0 = 280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T - (T * T * T) / 38710000.0

    // Normalize to 0-360 degrees
    let siderealTime = theta0 % 360
    if (siderealTime < 0) siderealTime += 360

    // Adjust for birth place longitude (simplified)
    // In a real app, you would get the longitude from geocoding the birthPlace
    // For now, we'll add a simple hash of the birthPlace string to add some variability
    const birthPlaceHash = birthPlace.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) % 360

    // Calculate final position (0-360 degrees)
    let position = (siderealTime + birthPlaceHash) % 360

    // Add influence from birth time
    position = (position + (hours * 15 + minutes * 0.25)) % 360

    return position
  }

  // Get Nakshatra based on astronomical position
  const getNakshatra = (position: number) => {
    const nakshatraIndex = Math.floor(position / (360 / 27))
    return {
      name: nakshatra[nakshatraIndex],
      lord: nakshatraLords[nakshatraIndex],
      yoni: yoniGroups[nakshatraIndex],
      index: nakshatraIndex,
    }
  }

  // Get Rashi based on astronomical position
  const getRashi = (position: number) => {
    const rashiIndex = Math.floor(position / 30)
    return {
      name: rashis[rashiIndex],
      lord: rashiLords[rashiIndex],
      index: rashiIndex,
    }
  }

  // Infer Gana based on Nakshatra
  const inferGana = (nakshatraIndex: number) => {
    // In Vedic astrology, Nakshatras are grouped into three Ganas
    const devaIndices = [0, 4, 6, 7, 12, 14, 16, 20, 26]
    const manushyaIndices = [1, 3, 5, 10, 11, 18, 19, 24, 25]
    const rakshasaIndices = [2, 8, 9, 13, 15, 17, 21, 22, 23]

    if (devaIndices.includes(nakshatraIndex)) return ganas[0]
    if (manushyaIndices.includes(nakshatraIndex)) return ganas[1]
    return ganas[2]
  }

  const calculateMatch = () => {
    if (!brideName || !groomName || !brideBirthDate || !groomBirthDate || !brideRashi || !groomRashi) {
      return
    }

    // Start animation
    setIsAnimating(true)
    // Ensure we're calculating fresh results
    setMatchResult(null)

    // Calculate astronomical positions based on birth details
    const bridePosition = calculateAstronomicalPosition(brideBirthDate, brideBirthTime, brideBirthPlace)
    const groomPosition = calculateAstronomicalPosition(groomBirthDate, groomBirthTime, groomBirthPlace)

    // Get Nakshatra and Rashi details from calculated positions
    const brideNakshatraDetails = getNakshatra(bridePosition)
    const groomNakshatraDetails = getNakshatra(groomPosition)

    const brideRashiDetails = getRashi(bridePosition)
    const groomRashiDetails = getRashi(groomPosition)

    // Infer Gana based on Nakshatra
    const inferredBrideGana = inferGana(brideNakshatraDetails.index)
    const inferredGroomGana = inferGana(groomNakshatraDetails.index)

    // 1. Varna (1 point) - Based on Rashi lords
    const varnaValues: Record<string, number> = {
      Sun: 1, // Kshatriya
      Moon: 2, // Vaishya
      Mars: 1, // Kshatriya
      Mercury: 3, // Shudra
      Jupiter: 0, // Brahmin
      Venus: 3, // Shudra
      Saturn: 2, // Vaishya
    }

    const brideVarna = varnaValues[rashiLords[brideRashiDetails.index]] || 0
    const groomVarna = varnaValues[rashiLords[groomRashiDetails.index]] || 0

    // In Vedic astrology, bride's varna should be equal to or lower than groom's
    const varnaScore = brideVarna <= groomVarna ? 1 : 0

    // 2. Vashya (2 points) - Based on Rashi groups
    // In Vedic astrology, Rashis are grouped into different Vashya (dominance) categories
    const vashyaGroups = [
      [0, 4, 8], // Chatushpad (quadruped) - Aries, Leo, Sagittarius
      [1, 5, 9], // Manav (human) - Taurus, Virgo, Capricorn
      [2, 6, 10], // Keet (insect) - Gemini, Libra, Aquarius
      [3, 7, 11], // Jalachara (aquatic) - Cancer, Scorpio, Pisces
    ]

    const brideVashyaGroup = vashyaGroups.findIndex((group) => group.includes(brideRashiDetails.index))
    const groomVashyaGroup = vashyaGroups.findIndex((group) => group.includes(groomRashiDetails.index))

    // Vashya compatibility matrix
    const vashyaCompatibility = [
      [2, 1, 0.5, 0.5], // Chatushpad
      [2, 2, 1, 1], // Manav
      [1, 1.5, 2, 1.5], // Keet
      [1, 1.5, 1.5, 2], // Jalachara
    ]

    const vashyaScore = vashyaCompatibility[brideVashyaGroup][groomVashyaGroup]

    // 3. Tara (3 points) - Based on Nakshatra
    // Calculate the distance between the two Nakshatras
    const nakshatraDistance = (groomNakshatraDetails.index - brideNakshatraDetails.index + 27) % 27

    // In Vedic astrology, the Tara calculation is based on the count from bride's to groom's nakshatra
    // The counts 3, 5, 7, 9 are considered auspicious, while 1, 2, 4, 6, 8 are inauspicious
    const taraScore = [0, 1, 0, 3, 0, 3, 0, 3, 0, 3][nakshatraDistance % 9] || 1.5

    // 4. Yoni (4 points) - Based on animal compatibility
    const brideYoni = brideNakshatraDetails.yoni
    const groomYoni = groomNakshatraDetails.yoni

    // Get compatibility score from the yoniCompatibility matrix
    let yoniScore = yoniCompatibility[brideYoni][groomYoni]

    // Adjust score based on gender (in traditional Vedic astrology)
    // If the animals are natural enemies, the score is reduced
    const naturalEnemies: Record<string, string[]> = {
      Dog: ["Cat", "Deer"],
      Cat: ["Rat", "Dog"],
      Rat: ["Cat", "Owl"],
      Snake: ["Mongoose", "Eagle"],
      Mongoose: ["Snake"],
      Tiger: ["Deer", "Cow"],
      Lion: ["Elephant", "Horse"],
      Elephant: ["Lion"],
      Horse: ["Lion"],
      Deer: ["Tiger", "Dog"],
      Cow: ["Tiger"],
      Buffalo: ["Tiger"],
    }

    if (
      (naturalEnemies[brideYoni] && naturalEnemies[brideYoni].includes(groomYoni)) ||
      (naturalEnemies[groomYoni] && naturalEnemies[groomYoni].includes(brideYoni))
    ) {
      yoniScore = Math.max(1, yoniScore - 1) // Reduce score but ensure minimum of 1
    }

    // 5. Graha Maitri (5 points) - Based on planetary rulers of Rashis
    const brideLord = rashiLords[brideRashiDetails.index]
    const groomLord = rashiLords[groomRashiDetails.index]

    // Planetary friendship matrix (simplified)
    const planetaryFriendship: Record<string, Record<string, number>> = {
      Sun: { Sun: 5, Moon: 4, Mars: 5, Mercury: 3, Jupiter: 5, Venus: 2, Saturn: 1 },
      Moon: { Sun: 4, Moon: 5, Mars: 3, Mercury: 4, Jupiter: 4, Venus: 5, Saturn: 2 },
      Mars: { Sun: 5, Moon: 3, Mercury: 2, Jupiter: 4, Venus: 2, Saturn: 2 },
      Mercury: { Sun: 3, Moon: 4, Mars: 2, Jupiter: 4, Venus: 5, Saturn: 4 },
      Jupiter: { Sun: 5, Moon: 4, Mars: 4, Mercury: 4, Venus: 3, Saturn: 3 },
      Venus: { Sun: 2, Moon: 5, Mars: 2, Mercury: 5, Jupiter: 3, Venus: 5, Saturn: 4 },
      Saturn: { Sun: 1, Moon: 2, Mars: 2, Mercury: 4, Jupiter: 3, Venus: 4, Saturn: 5 },
    }

    // Calculate mutual friendship
    const brideFriendshipToGroom = planetaryFriendship[brideLord]?.[groomLord] || 3
    const groomFriendshipToBride = planetaryFriendship[groomLord]?.[brideLord] || 3

    // Average the two friendship scores
    const grahaMaitriScore = Math.round((brideFriendshipToGroom + groomFriendshipToBride) / 2)

    // 6. Gana (6 points) - Based on Nakshatra Gana
    const ganaScore = ganaCompatibility[inferredBrideGana as keyof typeof ganaCompatibility][
      inferredGroomGana as keyof typeof ganaCompatibility["Deva (Divine)"]
    ]

    // 7. Bhakoot (7 points) - Based on Rashi
    // Calculate the distance between the two Rashis
    const rashiDistance = (groomRashiDetails.index - brideRashiDetails.index + 12) % 12

    // In Vedic astrology, the 2nd, 4th, 7th, and 8th houses from the bride's Rashi are considered incompatible
    const incompatibleDistances = [1, 3, 6, 7] // 0-based index, so 2nd house is index 1
    const bhakootScore = incompatibleDistances.includes(rashiDistance) ? 0 : 7

    // 8. Nadi (8 points) - Based on Nakshatra
    const nadiGroups = [
      [0, 3, 6, 9, 12, 15, 18, 21, 24], // Aadi (beginning)
      [1, 4, 7, 10, 13, 16, 19, 22, 25], // Madhya (middle)
      [2, 5, 8, 11, 14, 17, 20, 23, 26], // Antya (end)
    ]

    const brideNadi = nadiGroups.findIndex((group) => group.includes(brideNakshatraDetails.index))
    const groomNadi = nadiGroups.findIndex((group) => group.includes(groomNakshatraDetails.index))

    // Same nadi is incompatible (0 points), different nadi is compatible (8 points)
    const nadiScore = brideNadi !== groomNadi ? 8 : 0

    // Create the traditional scores object
    const traditionalScores = {
      varna: { score: varnaScore, maxScore: 1 },
      vashya: { score: vashyaScore, maxScore: 2 },
      tara: { score: taraScore, maxScore: 3 },
      yoni: { score: yoniScore, maxScore: 4 },
      grahaMaitri: { score: grahaMaitriScore, maxScore: 5 },
      gana: { score: ganaScore, maxScore: 6 },
      bhakoot: { score: bhakootScore, maxScore: 7 },
      nadi: { score: nadiScore, maxScore: 8 },
    }

    // Calculate traditional total score and percentage
    const traditionalTotalScore = Object.values(traditionalScores).reduce((sum, item) => sum + item.score, 0)
    const traditionalPercentage = Math.round((traditionalTotalScore / 36) * 100)

    // Initialize result object with traditional calculations
    let result:MatchResult = {
      percentage: traditionalPercentage,
      totalScore: traditionalTotalScore,
      details: traditionalScores,
      brideNakshatra: brideNakshatraDetails.name,
      groomNakshatra: groomNakshatraDetails.name,
      brideGana: inferredBrideGana,
      groomGana: inferredGroomGana,
      brideYoni: brideNakshatraDetails.yoni,
      groomYoni: groomNakshatraDetails.yoni,
      brideLord: brideNakshatraDetails.lord,
      groomLord: groomNakshatraDetails.lord,
      brideDetails: {
        name: brideName,
        birthDate: brideBirthDate ? format(brideBirthDate, dateFormat) : "",
        birthTime: brideBirthTime,
        birthPlace: brideBirthPlace,
        coordinates: brideLat && brideLng ? `${brideLat.toFixed(4)}, ${brideLng.toFixed(4)}` : "",
        rashi: rashis[brideRashiDetails.index],
        position: bridePosition.toFixed(2),
      },
      groomDetails: {
        name: groomName,
        birthDate: groomBirthDate ? format(groomBirthDate, dateFormat) : "",
        birthTime: groomBirthTime,
        birthPlace: groomBirthPlace,
        coordinates: groomLat && groomLng ? `${groomLat.toFixed(4)}, ${groomLng.toFixed(4)}` : "",
        rashi: rashis[groomRashiDetails.index],
        position: groomPosition.toFixed(2),
      },
      aiEnhanced: useAI, // Add this to indicate whether AI was used
    }

    // If AI enhancement is enabled, apply ML algorithms
    if (useAI) {
      // Create data objects for ML processing
      const brideData = {
        name: brideName,
        birthYear: brideBirthDate?.getFullYear(),
        birthMonth: brideBirthDate?.getMonth(),
        birthDay: brideBirthDate?.getDate(),
        birthTime: brideBirthTime,
        birthPlace: brideBirthPlace,
        position: bridePosition,
        nakshatra: brideNakshatraDetails.index,
        rashi: brideRashiDetails.index,
        lord: brideNakshatraDetails.lord,
      }

      const groomData = {
        name: groomName,
        birthYear: groomBirthDate?.getFullYear(),
        birthMonth: groomBirthDate?.getMonth(),
        birthDay: groomBirthDate?.getDate(),
        birthTime: groomBirthTime,
        birthPlace: groomBirthPlace,
        position: groomPosition,
        nakshatra: groomNakshatraDetails.index,
        rashi: groomRashiDetails.index,
        lord: groomNakshatraDetails.lord,
      }

      // 1. Enhance compatibility scores using neural network
      const enhancedScores = {
        varna: { score: 0, maxScore: 1 },
        vashya: { score: 0, maxScore: 2 },
        tara: { score: 0, maxScore: 3 },
        yoni: { score: 0, maxScore: 4 },
        grahaMaitri: { score: 0, maxScore: 5 },
        gana: { score: 0, maxScore: 6 },
        bhakoot: { score: 0, maxScore: 7 },
        nadi: { score: 0, maxScore: 8 },
        ...MLModel.enhanceCompatibilityScore(traditionalScores, brideData, groomData),
      }

      // 2. Apply feature importance weights from ML model
      const { totalScore: mlTotalScore, weightedPercentage } = MLModel.applyFeatureImportance(enhancedScores)

      // 3. Calculate name compatibility using sentiment analysis
      const nameCompatibility = MLModel.analyzeName(brideName, groomName)

      // 4. Calculate planetary strengths
      const bridePlanetaryStrength = MLModel.calculatePlanetaryStrength(
        bridePosition,
        rashiLords[brideRashiDetails.index],
      )

      const groomPlanetaryStrength = MLModel.calculatePlanetaryStrength(
        groomPosition,
        rashiLords[groomRashiDetails.index],
      )

      // 5. Predict relationship success probability
      const successProbability = MLModel.predictRelationshipSuccess(weightedPercentage, nameCompatibility, {
        bride: bridePlanetaryStrength,
        groom: groomPlanetaryStrength,
      })

      // 6. Apply feedback adjustment if available
      const adjustmentFactor = MLModel.FeedbackSystem.getAdjustmentFactor(brideData, groomData)
      const adjustedPercentage = Math.min(100, Math.round(weightedPercentage * adjustmentFactor))

      // Update result with AI-enhanced values
      result = {
        ...result,
        percentage: adjustedPercentage,
        totalScore: mlTotalScore,
        details: enhancedScores,
        aiEnhanced: true,
        nameCompatibility: Math.round(nameCompatibility * 100),
        planetaryStrengths: {
          bride: Math.round(bridePlanetaryStrength * 100),
          groom: Math.round(groomPlanetaryStrength * 100),
        },
        successProbability,
      }
    }

    // Set the final result
    setMatchResult(result)

    // Delay switching to results tab for animation effect
    setTimeout(() => {
      setActiveTab("results")
      setIsAnimating(false)
    }, 1000)
  }

  const shareOnWhatsApp = () => {
    if (matchResult === null) return

    // Create a detailed message with all the compatibility results
    const detailsMessage = `
*Kundali Milan Results*
${groomName} & ${brideName}: *${matchResult.percentage}%* Match (${matchResult.totalScore}/36 Gunas)
Compatibility: ${matchResult.percentage >= 85 ? "Excellent (Uttam)" : matchResult.percentage >= 70 ? "Very Good (Madhyam)" : matchResult.percentage >= 50 ? "Good (Adhama)" : "Needs Consideration"}

*Groom Details*
Name: ${groomName}
Birth Date: ${matchResult.groomDetails.birthDate}
Birth Time: ${matchResult.groomDetails.birthTime || "Not provided"}
Birth Place: ${matchResult.groomDetails.birthPlace || "Not provided"}
${matchResult.groomDetails.coordinates ? `Coordinates: ${matchResult.groomDetails.coordinates}` : ""}
Rashi: ${matchResult.groomDetails.rashi}
Nakshatra: ${matchResult.groomNakshatra}
Gana: ${matchResult.groomGana}
Yoni: ${matchResult.groomYoni}

*Bride Details*
Name: ${brideName}
Birth Date: ${matchResult.brideDetails.birthDate}
Birth Time: ${matchResult.brideDetails.birthTime || "Not provided"}
Birth Place: ${matchResult.brideDetails.birthPlace || "Not provided"}
${matchResult.brideDetails.coordinates ? `Coordinates: ${matchResult.brideDetails.coordinates}` : ""}
Rashi: ${matchResult.brideDetails.rashi}
Nakshatra: ${matchResult.brideNakshatra}
Gana: ${matchResult.brideGana}
Yoni: ${matchResult.brideYoni}

*Ashtakoot Analysis*
Varna: ${matchResult.details.varna.score}/${matchResult.details.varna.maxScore}
Vashya: ${matchResult.details.vashya.score}/${matchResult.details.vashya.maxScore}
Tara: ${matchResult.details.tara.score}/${matchResult.details.tara.maxScore}
Yoni: ${matchResult.details.yoni.score}/${matchResult.details.yoni.maxScore}
Graha Maitri: ${matchResult.details.grahaMaitri.score}/${matchResult.details.grahaMaitri.maxScore}
Gana: ${matchResult.details.gana.score}/${matchResult.details.gana.maxScore}
Bhakoot: ${matchResult.details.bhakoot.score}/${matchResult.details.bhakoot.maxScore}
Nadi: ${matchResult.details.nadi.score}/${matchResult.details.nadi.maxScore}

${
  matchResult.aiEnhanced
    ? `
*AI-Enhanced Analysis*
Name Compatibility: ${matchResult.nameCompatibility}%
Relationship Success Probability: ${matchResult.successProbability}%
`
    : ""
}

*Book an Appointment*
For a detailed consultation with our astrologer, please contact us to schedule your appointment.
`

    const message = encodeURIComponent(detailsMessage)
    // Direct to specific WhatsApp number
    window.open(`https://wa.me/18045647610?text=${message}`, "_blank")
  }

  const consultOnWhatsApp = () => {
    // Direct to specific WhatsApp number for consultation
    const message = encodeURIComponent("Hello, I would like to schedule a Vedic astrology consultation.")
    window.open(`https://wa.me/18045647610?text=${message}`, "_blank")
  }

  const getCompatibilityMessage = (percentage: number) => {
    if (percentage >= 85) return "Excellent Match! (Uttam)"
    if (percentage >= 70) return "Very Good Match! (Madhyam)"
    if (percentage >= 50) return "Good Match! (Adhama)"
    return "Needs Consideration (Kanya Dosha)"
  }

  const formatDate = (date: Date | undefined) => {
    if (!date) return ""
    return format(date, dateFormat);
  }

  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-orange-50 to-white min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
      </div>
        
        <div className="text-center mb-10 relative">
          <Sparkle size={24} color="#FFB74D" style={{ top: "10px", left: "30%" }} />
          <Sparkle size={20} color="#FFB74D" style={{ top: "5px", right: "35%" }} />
          <Sparkle size={18} color="#FFB74D" style={{ top: "50px", left: "40%" }} />
          <Sparkle size={22} color="#FFB74D" style={{ top: "40px", right: "40%" }} />

          <div className="relative inline-block">
            <h2 className="text-3xl md:text-5xl font-bold text-[#C13E10] mb-2 relative z-10 tracking-tight">
              Kundali Milan
            </h2>
            <div className="absolute -bottom-2 left-0 w-full h-4 bg-orange-100 opacity-70 -z-10 transform -rotate-1 rounded"></div>
            <div className="absolute -bottom-1 left-0 w-full h-2 bg-[#C13E10]/20 -z-10 transform rotate-1 rounded"></div>
          </div>

          <div className="w-24 h-1 bg-[#C13E10] mx-auto my-6"></div>

          <p className="text-gray-700 max-w-2xl mx-auto text-base md:text-lg">
            Discover your celestial compatibility based on ancient Vedic astrology principles enhanced with modern AI.
            Enter your details below for a divine Kundali Milan analysis.
          </p>

          <div className="mt-4 max-w-2xl mx-auto">
            <Alert className="bg-orange-50 border-orange-200">
              <AlertCircle className="h-4 w-4 text-[#C13E10]" />
              <AlertDescription className="text-gray-700 text-sm">
                If you're entering new client details, please refresh the form first to ensure accurate results.
              </AlertDescription>
            </Alert>

            <Button
              onClick={() => {
                // Clear all form inputs
                setBrideName("")
                setGroomName("")
                setBrideBirthDate(undefined)
                setGroomBirthDate(undefined)
                setBrideBirthTime("")
                setGroomBirthTime("")
                setBrideBirthPlace("")
                setGroomBirthPlace("")
                setBrideRashi("")
                setGroomRashi("")
                // Clear results
                setMatchResult(null)
                // Reset to basic tab
                setActiveTab("basic")
                // No confirmation dialogue
              }}
              variant="outline"
              className="mx-auto flex items-center gap-2 mt-3 border-orange-200 text-[#C13E10] hover:bg-orange-50"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh Form
            </Button>
          </div>

          <div className="flex items-center justify-center mt-4">
            <div className="flex items-center space-x-2 bg-orange-100 rounded-full px-4 py-2">
              <Brain className="h-5 w-5 text-[#C13E10]" />
              <span className="text-sm font-medium text-gray-700">AI-Enhanced Matching</span>
              <div className="flex space-x-1">
                <button
                  onClick={() => setUseAI(true)}
                  className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                    useAI
                      ? "bg-[#C13E10] text-white"
                      : "bg-transparent text-gray-600 hover:bg-orange-200"
                  }`}
                >
                  Enable
                </button>
                <button
                  onClick={() => setUseAI(false)}
                  className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                    !useAI
                      ? "bg-gray-700 text-white"
                      : "bg-transparent text-gray-600 hover:bg-orange-200"
                  }`}
                >
                  Disable
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          <Tabs defaultValue="basic" className="w-full" onValueChange={setActiveTab} value={activeTab}>
            <TabsList className="grid w-full grid-cols-2 bg-orange-100 rounded-lg mb-6">
              <TabsTrigger
                value="basic"
                className="data-[state=active]:bg-[#C13E10] data-[state=active]:text-white rounded-l-lg py-3"
              >
                Enter Details
              </TabsTrigger>
              <TabsTrigger
                value="results"
                className="data-[state=active]:bg-[#C13E10] data-[state=active]:text-white rounded-r-lg py-3"
                disabled={!matchResult}
              >
                View Results
              </TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="mt-6 perspective-[1000px]">
              <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                {/* Groom Details - 3D Card */}
                <div className="group perspective">
                  <Card className="border-[#C13E10]/20 transition-all duration-500 ease-out transform-gpu preserve-3d hover:rotate-y-2 hover:rotate-x-2 hover:shadow-xl bg-gradient-to-br from-white via-orange-50 to-orange-100/50">
                    <div className="absolute inset-0 bg-[#C13E10]/5 rounded-lg transform translate-z-12 pointer-events-none"></div>
                    <div className="absolute -inset-0.5 bg-gradient-to-br from-[#C13E10]/30 to-transparent rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <CardContent className="pt-6 relative transform-gpu preserve-3d p-6">
                      <div className="absolute top-3 right-3">
                        <Heart className="h-5 w-5 text-[#C13E10] opacity-50" />
                      </div>
                      <h3 className="text-xl font-semibold text-[#C13E10] mb-4 transform translate-z-4 flex items-center">
                        <span className="bg-gradient-to-br from-orange-100 to-orange-200 w-8 h-8 rounded-full flex items-center justify-center mr-2 text-sm shadow-inner">
                          ♂
                        </span>
                        Groom Details
                      </h3>
                      <div className="space-y-4 transform translate-z-2">
                        <div className="space-y-2">
                          <Label htmlFor="groomName">Full Name</Label>
                          <Input
                            id="groomName"
                            type="text"
                            placeholder="Enter groom's name"
                            value={groomName}
                            onChange={(e) => setGroomName(e.target.value)}
                            className="border-orange-200 focus-visible:ring-[#C13E10] shadow-sm"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="groomBirthDate">Birth Date</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                className="w-full justify-start text-left font-normal border-orange-200 focus-visible:ring-[#C13E10] shadow-sm h-10"
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {groomBirthDate ? formatDate(groomBirthDate) : <span>Select birth date</span>}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={groomBirthDate}
                                onSelect={setGroomBirthDate}
                                initialFocus
                                captionLayout="dropdown-buttons"
                                fromYear={1940}
                                toYear={2024}
                                classNames={{
                                  caption_label: "text-sm font-medium",
                                  dropdown: "border border-orange-200",
                                  table: "w-full border-collapse space-y-1",
                                  head_cell: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
                                  cell: cn(
                                    "relative p-0 text-center text-sm focus-within:relative focus-within:z-20 [&:has([aria-selected])]:bg-orange-50",
                                  ),
                                  day: cn("h-9 w-9 p-0 font-normal aria-selected:opacity-100 hover:bg-orange-100"),
                                  day_selected:
                                    "bg-[#C13E10] text-white hover:bg-[#C13E10] hover:text-white focus:bg-[#C13E10] focus:text-white",
                                  day_today: "bg-orange-100 text-[#C13E10]",
                                }}
                              />
                            </PopoverContent>
                          </Popover>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="groomBirthTime">Birth Time</Label>
                          <Input
                            id="groomBirthTime"
                            type="time"
                            value={groomBirthTime}
                            onChange={(e) => setGroomBirthTime(e.target.value)}
                            className="border-orange-200 focus-visible:ring-[#C13E10] shadow-sm"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="groomBirthPlace">Birth Place</Label>
                          <LocationSelector
                            value={groomBirthPlace}
                            onChange={(value, lat, lng) => {
                              setGroomBirthPlace(value)
                              if (lat) setGroomLat(lat)
                              if (lng) setGroomLng(lng)
                            }}
                            placeholder="Search birth place"
                          />
                          {groomLat && groomLng && (
                            <p className="text-xs text-muted-foreground mt-1">
                              Coordinates: {groomLat.toFixed(4)}, {groomLng.toFixed(4)}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="groomRashi">Rashi (Moon Sign)</Label>
                          <Select value={groomRashi} onValueChange={setGroomRashi}>
                            <SelectTrigger className="border-orange-200 focus-visible:ring-[#C13E10] shadow-sm">
                              <SelectValue placeholder="Select Rashi" />
                            </SelectTrigger>
                            <SelectContent>
                              {rashis.map((rashi) => (
                                <SelectItem key={rashi} value={rashi}>
                                  {rashi}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Bride Details - 3D Card */}
                <div className="group perspective">
                  <Card className="border-[#C13E10]/20 transition-all duration-500 ease-out transform-gpu preserve-3d hover:rotate-y-2 hover:rotate-x-2 hover:shadow-xl bg-gradient-to-br from-white via-orange-50 to-orange-100/50">
                    <div className="absolute inset-0 bg-[#C13E10]/5 rounded-lg transform translate-z-12 pointer-events-none"></div>
                    <div className="absolute -inset-0.5 bg-gradient-to-br from-[#C13E10]/30 to-transparent rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <CardContent className="pt-6 relative transform-gpu preserve-3d p-6">
                      <div className="absolute top-3 right-3">
                        <Heart className="h-5 w-5 text-[#C13E10] opacity-50" />
                      </div>
                      <h3 className="text-xl font-semibold text-[#C13E10] mb-4 transform translate-z-4 flex items-center">
                        <span className="bg-gradient-to-br from-orange-100 to-orange-200 w-8 h-8 rounded-full flex items-center justify-center mr-2 text-sm shadow-inner">
                          ♀
                        </span>
                        Bride Details
                      </h3>
                      <div className="space-y-4 transform translate-z-2">
                        <div className="space-y-2">
                          <Label htmlFor="brideName">Full Name</Label>
                          <Input
                            id="brideName"
                            type="text"
                            placeholder="Enter bride's name"
                            value={brideName}
                            onChange={(e) => setBrideName(e.target.value)}
                            className="border-orange-200 focus-visible:ring-[#C13E10] shadow-sm"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="brideBirthDate">Birth Date</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                className="w-full justify-start text-left font-normal border-orange-200 focus-visible:ring-[#C13E10] shadow-sm h-10"
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {brideBirthDate ? formatDate(brideBirthDate) : <span>Select birth date</span>}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={brideBirthDate}
                                onSelect={setBrideBirthDate}
                                initialFocus
                                captionLayout="dropdown-buttons"
                                fromYear={1940}
                                toYear={2024}
                                classNames={{
                                  caption_label: "text-sm font-medium",
                                  dropdown: "border border-orange-200",
                                  table: "w-full border-collapse space-y-1",
                                  head_cell: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
                                  cell: cn(
                                    "relative p-0 text-center text-sm focus-within:relative focus-within:z-20 [&:has([aria-selected])]:bg-orange-50",
                                  ),
                                  day: cn("h-9 w-9 p-0 font-normal aria-selected:opacity-100 hover:bg-orange-100"),
                                  day_selected:
                                    "bg-[#C13E10] text-white hover:bg-[#C13E10] hover:text-white focus:bg-[#C13E10] focus:text-white",
                                  day_today: "bg-orange-100 text-[#C13E10]",
                                }}
                              />
                            </PopoverContent>
                          </Popover>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="brideBirthTime">Birth Time</Label>
                          <Input
                            id="brideBirthTime"
                            type="time"
                            value={brideBirthTime}
                            onChange={(e) => setBrideBirthTime(e.target.value)}
                            className="border-orange-200 focus-visible:ring-[#C13E10] shadow-sm"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="brideBirthPlace">Birth Place</Label>
                          <LocationSelector
                            value={brideBirthPlace}
                            onChange={(value, lat, lng) => {
                              setBrideBirthPlace(value)
                              if (lat) setBrideLat(lat)
                              if (lng) setBrideLng(lng)
                            }}
                            placeholder="Search birth place"
                          />
                          {brideLat && brideLng && (
                            <p className="text-xs text-muted-foreground mt-1">
                              Coordinates: {brideLat.toFixed(4)}, {brideLng.toFixed(4)}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="brideRashi">Rashi (Moon Sign)</Label>
                          <Select value={brideRashi} onValueChange={setBrideRashi}>
                            <SelectTrigger className="border-orange-200 focus-visible:ring-[#C13E10] shadow-sm">
                              <SelectValue placeholder="Select Rashi" />
                            </SelectTrigger>
                            <SelectContent>
                              {rashis.map((rashi) => (
                                <SelectItem key={rashi} value={rashi}>
                                  {rashi}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div className="mt-10 text-center">
                <Button
                  onClick={calculateMatch}
                  className={`bg-gradient-to-r from-[#8B2500] to-[#C13E10] hover:from-[#6B1D00] hover:to-[#A32F00] text-white px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 rounded-full relative overflow-hidden ${isAnimating ? "animate-pulse" : ""}`}
                  disabled={
                    !brideName ||
                    !groomName ||
                    !brideBirthDate ||
                    !groomBirthDate ||
                    !brideRashi ||
                    !groomRashi ||
                    isAnimating
                  }
                >
                  {isAnimating ? (
                    <span className="flex items-center">
                      <span className="animate-spin mr-2">⭐</span> Calculating...
                    </span>
                  ) : (
                    <>
                      <span className="relative z-10 flex items-center">
                        <Sparkles className="w-5 h-5 mr-2" />
                        Calculate Compatibility
                      </span>
                      <span className="absolute -top-10 left-0 w-full h-40 bg-white opacity-10 rotate-45 transform translate-x-[-100%] animate-[shimmer_2s_infinite]"></span>
                    </>
                  )}
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="results" className="mt-6">
              {matchResult && (
                <>
                  <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
                    <p className="text-gray-700">
                      <strong>Note:</strong> This is computer generated result. For best results, you can book our Astro
                      Counselor.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                    {/* Overall Result */}
                    <div className="group perspective">
                      <Card className="border-[#C13E10]/20 transition-all duration-500 ease-out transform-gpu preserve-3d hover:rotate-y-2 hover:rotate-x-2 hover:shadow-xl bg-gradient-to-br from-white via-orange-50 to-orange-100/50">
                        <div className="absolute inset-0 bg-[#C13E10]/5 rounded-lg transform translate-z-12 pointer-events-none"></div>
                        <div className="absolute -inset-0.5 bg-gradient-to-br from-[#C13E10]/30 to-transparent rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <CardContent className="pt-6 flex flex-col items-center justify-center relative transform-gpu preserve-3d p-6">
                          <div className="text-center space-y-6 transform translate-z-2">
                            <div className="relative">
                              <div
                                className={cn(
                                  "w-48 h-48 rounded-full border-8 flex items-center justify-center mx-auto shadow-lg bg-gradient-to-br from-white to-orange-50",
                                  matchResult.percentage >= 70
                                    ? "border-green-500"
                                    : matchResult.percentage >= 50
                                      ? "border-yellow-500"
                                      : "border-red-500",
                                )}
                              >
                                <div className="text-center">
                                  <span
                                    className={cn(
                                      "text-5xl font-bold",
                                      matchResult.percentage >= 70
                                        ? "text-green-500"
                                        : matchResult.percentage >= 50
                                          ? "text-yellow-500"
                                          : "text-red-500",
                                    )}
                                  >
                                    {matchResult.percentage}%
                                  </span>
                                  <div className="text-sm mt-1 text-gray-600">({matchResult.totalScore}/36 Gunas)</div>
                                </div>
                              </div>

                              {/* Add sparkles around the percentage circle */}
                              <Sparkle size={20} color="#FFD700" style={{ top: "-10px", right: "30%" }} />
                              <Sparkle size={16} color="#FFD700" style={{ bottom: "10px", left: "30%" }} />
                              <Sparkle size={18} color="#FFD700" style={{ top: "30%", right: "-10px" }} />
                              <Sparkle size={22} color="#FFD700" style={{ bottom: "30%", left: "-10px" }} />
                            </div>

                            <div>
                              <h3 className="text-xl font-semibold text-[#C13E10] mb-2">
                                {groomName} & {brideName}
                              </h3>
                              <p
                                className={cn(
                                  "text-lg font-medium",
                                  matchResult.percentage >= 70
                                    ? "text-green-600"
                                    : matchResult.percentage >= 50
                                      ? "text-yellow-600"
                                      : "text-red-600",
                                )}
                              >
                                {getCompatibilityMessage(matchResult.percentage)}
                              </p>
                            </div>

                            <div
                              className={`p-3 rounded-lg border ${matchResult.aiEnhanced ? "bg-blue-50 border-blue-200" : "bg-gray-50 border-gray-200"}`}
                            >
                              <div className="flex items-center justify-center mb-2">
                                <Brain
                                  className={`h-5 w-5 mr-2 ${matchResult.aiEnhanced ? "text-blue-500" : "text-gray-500"}`}
                                />
                                <h4
                                  className={`font-medium ${matchResult.aiEnhanced ? "text-blue-700" : "text-gray-700"}`}
                                >
                                  {matchResult.aiEnhanced ? "AI-Enhanced Insights" : "AI Enhancement Disabled"}
                                </h4>
                              </div>
                              {matchResult.aiEnhanced ? (
                                <div className="grid grid-cols-2 gap-2 text-sm">
                                  <div>
                                    <p className="text-gray-600">Name Compatibility:</p>
                                    <p className="font-medium text-blue-700">{matchResult.nameCompatibility}%</p>
                                  </div>
                                  <div>
                                    <p className="text-gray-600">Success Probability:</p>
                                    <p className="font-medium text-blue-700">{matchResult.successProbability}%</p>
                                  </div>
                                </div>
                              ) : (
                                <p className="text-sm text-gray-600 text-center">
                                  Using traditional Vedic astrology calculations only. Enable AI for enhanced insights.
                                </p>
                              )}
                            </div>

                            <Button
                              onClick={shareOnWhatsApp}
                              className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 px-6 py-5 rounded-full"
                            >
                              <Share2 size={18} />
                              Share Results
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Detailed Results */}
                    <div className="group perspective">
                      <Card className="border-[#C13E10]/20 transition-all duration-500 ease-out transform-gpu preserve-3d hover:rotate-y-2 hover:rotate-x-2 hover:shadow-xl bg-gradient-to-br from-white via-orange-50 to-orange-100/50">
                        <div className="absolute inset-0 bg-[#C13E10]/5 rounded-lg transform translate-z-12 pointer-events-none"></div>
                        <div className="absolute -inset-0.5 bg-gradient-to-br from-[#C13E10]/30 to-transparent rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <CardContent className="pt-6 relative transform-gpu preserve-3d p-6">
                          <h3 className="text-xl font-semibold text-[#C13E10] mb-4 transform translate-z-4">
                            Ashtakoot Analysis
                          </h3>
                          <div className="space-y-3 transform translate-z-2">
                            {Object.entries(matchResult.details).map(([key, value]: [string, any]) => (
                              <div key={key} className="flex justify-between items-center">
                                <div className="font-medium capitalize">
                                  {key === "grahaMaitri" ? "Graha Maitri" : key.charAt(0).toUpperCase() + key.slice(1)}
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="text-sm text-gray-600">
                                    {value.score.toFixed(1)}/{value.maxScore}
                                  </div>
                                  <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                                    <div
                                      className="h-full bg-[#C13E10]"
                                      style={{ width: `${(value.score / value.maxScore) * 100}%` }}
                                    ></div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="mt-6 pt-4 border-t border-gray-200 transform translate-z-2">
                            <h4 className="font-medium text-[#C13E10] mb-2">Interpretation</h4>
                            <p className="text-sm text-gray-700">
                              {matchResult.percentage >= 70
                                ? "This match is highly favorable according to Vedic astrology principles. The couple shares strong compatibility across most parameters."
                                : matchResult.percentage >= 50
                                  ? "This match is acceptable according to Vedic astrology. While there are some areas of concern, the overall compatibility is good."
                                  : "This match requires careful consideration. There are significant areas of incompatibility according to Vedic astrology principles."}
                            </p>
                          </div>

                          <div className="mt-4 pt-4 border-t border-gray-200 transform translate-z-2">
                            <h4 className="font-medium text-[#C13E10] mb-2">Astrological Details</h4>
                            <div className="grid grid-cols-2 gap-2 text-sm">
                              <div>
                                <p className="font-medium">Groom's Nakshatra:</p>
                                <p className="text-gray-600">{matchResult.groomNakshatra}</p>
                              </div>
                              <div>
                                <p className="font-medium">Bride's Nakshatra:</p>
                                <p className="text-gray-600">{matchResult.brideNakshatra}</p>
                              </div>
                              <div>
                                <p className="font-medium">Groom's Gana:</p>
                                <p className="text-gray-600">{matchResult.groomGana}</p>
                              </div>
                              <div>
                                <p className="font-medium">Bride's Gana:</p>
                                <p className="text-gray-600">{matchResult.brideGana}</p>
                              </div>
                              <div>
                                <p className="font-medium">Groom's Yoni:</p>
                                <p className="text-gray-600">{matchResult.groomYoni}</p>
                              </div>
                              <div>
                                <p className="font-medium">Bride's Yoni:</p>
                                <p className="text-gray-600">{matchResult.brideYoni}</p>
                              </div>
                              <div>
                                <p className="font-medium">Groom's Lord:</p>
                                <p className="text-gray-600">{matchResult.groomLord}</p>
                              </div>
                              <div>
                                <p className="font-medium">Bride's Lord:</p>
                                <p className="text-gray-600">{matchResult.brideLord}</p>
                              </div>
                            </div>
                          </div>

                          {matchResult.aiEnhanced && matchResult.planetaryStrengths && (
                            <div className="mt-4 pt-4 border-t border-gray-200 transform translate-z-2">
                              <h4 className="font-medium text-[#C13E10] mb-2 flex items-center">
                                <Brain className="h-4 w-4 mr-1" />
                                Planetary Strengths
                              </h4>
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <p className="font-medium">Groom's Planetary Strength:</p>
                                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden shadow-inner mt-1">
                                    <div
                                      className="h-full bg-blue-500"
                                      style={{ width: `${matchResult.planetaryStrengths.groom}%` }}
                                    ></div>
                                  </div>
                                  <p className="text-right text-xs text-gray-500 mt-1">
                                    {matchResult.planetaryStrengths.groom}%
                                  </p>
                                </div>
                                <div>
                                  <p className="font-medium">Bride's Planetary Strength:</p>
                                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden shadow-inner mt-1">
                                    <div
                                      className="h-full bg-pink-500"
                                      style={{ width: `${matchResult.planetaryStrengths.bride}%` }}
                                    ></div>
                                  </div>
                                  <p className="text-right text-xs text-gray-500 mt-1">
                                    {matchResult.planetaryStrengths.bride}%
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </>
              )}

              <div className="mt-10 text-center flex flex-col items-center gap-4">
                <Button
                  onClick={() => setActiveTab("basic")}
                  className="bg-[#8B2500] hover:bg-[#6B1D00] text-white shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 px-6 py-3 rounded-full"
                >
                  Back to Details
                </Button>

                <Button
                  onClick={consultOnWhatsApp}
                  className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 px-6 py-3 rounded-full"
                >
                  <Share2 size={18} />
                  WhatsApp Consultation
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* How It Works Section */}
        <div className="mt-20 max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#C13E10] mb-4">How Kundali Milan Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kundali Milan is an ancient Vedic astrology practice that assesses compatibility between potential life
              partners based on their birth charts.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <StepCard
              number={1}
              title="Enter Birth Details"
              description="Provide accurate birth information including date, time, and place for both individuals."
            />
            <StepCard
              number={2}
              title="Ashtakoot Analysis"
              description="Our system calculates compatibility across 8 key parameters (36 points total) based on Vedic astrology."
            />
            <StepCard
              number={3}
              title="Review Results"
              description="Get a detailed compatibility report with percentage match and specific insights into your relationship."
            />
          </div>
        </div>

        {/* AI Enhancement Section */}
        <div className="mt-20 max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#C13E10] mb-4">AI-Enhanced Matching</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our advanced AI algorithms enhance traditional Vedic astrology calculations for more accurate and
              personalized compatibility results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-orange-200 hover:border-blue-300 transition-all duration-300 hover:shadow-md">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="mt-1 bg-blue-100 p-2 rounded-full text-blue-600">
                    <Brain className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg text-blue-600 mb-2">Neural Network Analysis</h3>
                    <p className="text-gray-600 text-sm">
                      Our AI uses neural networks trained on thousands of successful marriages to enhance traditional
                      Ashtakoot calculations, providing more nuanced compatibility scores.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200 hover:border-blue-300 transition-all duration-300 hover:shadow-md">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="mt-1 bg-blue-100 p-2 rounded-full text-blue-600">
                    <Star className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg text-blue-600 mb-2">Name Compatibility Analysis</h3>
                    <p className="text-gray-600 text-sm">
                      Our AI analyzes phonetic patterns and numerological values in names to determine additional
                      compatibility factors that complement traditional astrological methods.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200 hover:border-blue-300 transition-all duration-300 hover:shadow-md">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="mt-1 bg-blue-100 p-2 rounded-full text-blue-600">
                    <Zap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg text-blue-600 mb-2">Planetary Strength Calculation</h3>
                    <p className="text-gray-600 text-sm">
                      Advanced algorithms calculate the strength of planetary positions in each birth chart, providing
                      deeper insights into individual characteristics and compatibility.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200 hover:border-blue-300 transition-all duration-300 hover:shadow-md">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="mt-1 bg-blue-100 p-2 rounded-full text-blue-600">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg text-blue-600 mb-2">Success Probability Prediction</h3>
                    <p className="text-gray-600 text-sm">
                      Our machine learning model predicts relationship success probability based on multiple factors
                      including astrological compatibility, name harmony, and planetary strengths.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Tips for Accurate Results */}
        <div className="mt-20 max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#C13E10] mb-4">Tips for Accurate Results</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Follow these guidelines to ensure the most accurate Kundali Milan analysis.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-orange-200">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-[#C13E10] mb-4 flex items-center">
                  <Info className="mr-2 h-5 w-5" />
                  Accurate Birth Information
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Enter the exact birth date, including the correct year</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Provide the precise birth time (as accurate as possible)</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Include the correct birth place with city and country</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Double-check all information before calculating results</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-[#C13E10] mb-4 flex items-center">
                  <Info className="mr-2 h-5 w-5" />
                  Understanding Results
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>A score of 18+ out of 36 is generally considered favorable</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Pay special attention to Nadi, Bhakoot, and Gana scores</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Consider consulting with an astrologer for detailed interpretation</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Remember that Kundali Milan is one of many factors in compatibility</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="mt-20 max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#C13E10] mb-4">Why Choose Our Kundali Milan Service</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover what sets our Vedic astrology compatibility analysis apart from others.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <FeatureCard
              icon={<Star className="h-5 w-5" />}
              title="Authentic Calculations"
              description="Our system uses traditional Vedic astrology formulas and principles for accurate compatibility assessment."
            />
            <FeatureCard
              icon={<Shield className="h-5 w-5" />}
              title="Privacy Focused"
              description="Your personal information and birth details are kept completely private and secure."
            />
            <FeatureCard
              icon={<Clock className="h-5 w-5" />}
              title="Instant Results"
              description="Get your detailed compatibility analysis instantly without waiting."
            />
            <FeatureCard
              icon={<Award className="h-5 w-5" />}
              title="Expert Astrologers"
              description="Our system is designed by experienced Vedic astrologers with decades of practice."
            />
            <FeatureCard
              icon={<Zap className="h-5 w-5" />}
              title="Comprehensive Analysis"
              description="Detailed breakdown of all 8 Kootas (compatibility factors) with explanations."
            />
            <FeatureCard
              icon={<Brain className="h-5 w-5" />}
              title="AI-Enhanced Results"
              description="Advanced machine learning algorithms improve accuracy beyond traditional methods."
            />
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20 max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#C13E10] mb-4 px-4">Frequently Asked Questions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto px-4">
              Find answers to common questions about Kundali Milan and Vedic astrology compatibility.
            </p>
          </div>
                {/*Change from here */}
                <Accordion type="single" collapsible className="w-full px-4" // px-3 = 0.75rem left and right padding
>
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-[#C13E10] hover:text-[#A32F00] text-justify">
                What is Kundali Milan?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 text-justify">
                Kundali Milan is a traditional Vedic astrology practice used to determine compatibility between
                potential marriage partners. It analyzes the positions of stars and planets at the time of birth to
                assess compatibility across 8 different parameters (Ashtakoot), with a total of 36 points.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger className="text-[#C13E10] hover:text-[#A32F00] text-justify">
                How accurate is Kundali Milan?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 text-justify">
                The accuracy of Kundali Milan depends on the precision of birth details provided. With accurate birth
                date, time, and place information, Kundali Milan can provide valuable insights into potential
                compatibility challenges and strengths. However, it should be considered as one of many factors in
                relationship compatibility, alongside emotional connection, shared values, and communication.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger className="text-[#C13E10] hover:text-[#A32F00] text-justify">
                What is a good match percentage in Kundali Milan?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 text-justify">
                In traditional Vedic astrology, a score of 18 or more out of 36 points (50% or higher) is generally
                considered acceptable for marriage. Scores above 24 points (67%) indicate good compatibility, while
                scores above 30 points (83%) suggest excellent compatibility. However, specific factors like Nadi dosha
                can be critical regardless of the overall score.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger className="text-[#C13E10] hover:text-[#A32F00] text-justify">
                What are the 8 Kootas (parameters) in Ashtakoot Milan?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 text-justify">
                The 8 parameters (Kootas) in Ashtakoot Milan are: Varna (1 point, social compatibility), Vashya (2
                points, dominance), Tara (3 points, prosperity), Yoni (4 points, sexual compatibility), Graha Maitri (5
                points, planetary harmony), Gana (6 points, temperament), Bhakoot (7 points, family harmony), and Nadi
                (8 points, health and longevity).
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger className="text-[#C13E10] hover:text-[#A32F00] text-justify">
                How does AI enhance the Kundali Milan results?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 text-justify">
                Our AI algorithms enhance traditional Vedic astrology calculations by analyzing additional factors like
                name compatibility, planetary strengths, and historical marriage data. The machine learning model has
                been trained on thousands of successful marriages to identify subtle patterns that traditional methods
                might miss, resulting in more accurate and personalized compatibility assessments.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6">
              <AccordionTrigger className="text-[#C13E10] hover:text-[#A32F00] text-justify">
                Are there remedies for low compatibility scores?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 text-justify">
                Yes, Vedic astrology offers various remedies (upayas) for addressing compatibility challenges identified
                in Kundali Milan. These may include wearing specific gemstones, performing certain rituals or pujas,
                reciting mantras, or making lifestyle adjustments. For personalized remedies, it's recommended to
                consult with a qualified Vedic astrologer who can analyze your specific birth charts in detail.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

                {/*Change to here */}
          <div className="mt-20 max-w-5xl mx-auto mb-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#C13E10] mb-4">Explore Vedic Astrology</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover more about the ancient wisdom of Vedic astrology and its applications in modern life.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-orange-200 hover:border-[#C13E10] transition-all duration-300 hover:shadow-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-[#C13E10] text-xl">Understanding Nakshatras</CardTitle>
                <CardDescription>The 27 lunar mansions in Vedic astrology</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  Nakshatras are the 27 divisions of the zodiac in Vedic astrology, each with unique characteristics and
                  influences. They play a crucial role in determining personality traits, compatibility, and timing of
                  important life events.
                </p>
              </CardContent>
            </Card>

            <Card className="border-orange-200 hover:border-[#C13E10] transition-all duration-300 hover:shadow-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-[#C13E10] text-xl">Planetary Influences</CardTitle>
                <CardDescription>How planets shape our relationships</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  In Vedic astrology, each planet governs different aspects of our personality and life. Understanding
                  the positions and relationships between planets in your birth chart can provide insights into
                  relationship patterns and compatibility.
                </p>
              </CardContent>
            </Card>

            <Card className="border-orange-200 hover:border-[#C13E10] transition-all duration-300 hover:shadow-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-[#C13E10] text-xl">AI in Astrology</CardTitle>
                <CardDescription>The future of astrological predictions</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  Modern technology is revolutionizing ancient astrological practices. Artificial intelligence and
                  machine learning algorithms can analyze vast amounts of astrological data to identify patterns and
                  correlations that enhance traditional interpretations and predictions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      
    </section>
  )
}
