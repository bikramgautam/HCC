"use client"

import type React from "react"

import { useState, type FormEvent } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, Heart, Star, Users, Calendar, Globe, MapPin, Shield } from "lucide-react"

export default function MatrimonyLanding() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    age: "",
    height: "",
    caste: "",
    gotra: "",
    familyBackground: "",
    education: "",
    profession: "",
    presentAddress: "",
    permanentAddress: "",
    visaStatus: "",
    additionalInfo: "",
    matrimonyType: "Nepalese", // Default value
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData({
      ...formData,
      [id]: value,
    })
  }

  const handleMatrimonyTypeChange = (type: string) => {
    setFormData({
      ...formData,
      matrimonyType: type,
    })
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    // Format the message for WhatsApp
    let message = `*New Matrimony Inquiry*\n\n`
    message += `*Type:* ${formData.matrimonyType} Matrimony\n\n`
    message += `*Personal Information*\n`
    message += `Name: ${formData.firstName} ${formData.lastName}\n`
    message += `Email: ${formData.email}\n`
    message += `Age: ${formData.age}\n`
    message += `Height: ${formData.height}\n\n`

    message += `*Cultural Background*\n`
    message += `Caste: ${formData.caste}\n`
    message += `Gotra: ${formData.gotra}\n`
    message += `Family Background: ${formData.familyBackground}\n\n`

    message += `*Education & Profession*\n`
    message += `Education: ${formData.education}\n`
    message += `Profession: ${formData.profession}\n\n`

    message += `*Address Information*\n`
    message += `Present Address: ${formData.presentAddress}\n`
    message += `Permanent Address: ${formData.permanentAddress}\n`

    if (formData.visaStatus) {
      message += `Visa Status: ${formData.visaStatus}\n\n`
    }

    if (formData.additionalInfo) {
      message += `*Additional Information*\n${formData.additionalInfo}`
    }

    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message)

    // Create WhatsApp URL with the provided phone number
    const whatsappUrl = `https://wa.me/18045647610?text=${encodedMessage}`

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, "_blank")
  }

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-red-50 to-orange-50">
      {/* Hero Section */}
      <section className="relative py-12 md:py-20 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/placeholder.svg?height=800&width=1600&text=Hindu+Wedding+Ceremony+Infographic"
            alt="Traditional Hindu wedding ceremony infographic showing various rituals and customs"
            fill
            className="object-cover opacity-15"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-orange-600/20" />
        </div>
        <div className="container relative z-10 px-4 mx-auto">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="space-y-4">
              <div className="inline-block rounded-lg bg-red-100 px-3 py-1 text-sm text-red-800">
                Hindu Cultural Center
              </div>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl text-red-900">
                Find Your Perfect <span className="text-red-600">Life Partner</span>
              </h1>
              <p className="max-w-[600px] text-gray-700 md:text-xl">
                Connecting hearts through tradition and values. Our matrimony service helps Hindus from Nepal and India
                find their soulmates across the globe.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  className="bg-red-600 hover:bg-red-700 text-white"
                  size="lg"
                  onClick={() => {
                    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })
                  }}
                >
                  Start Your Journey
                </Button>
                <Button
                  variant="outline"
                  className="border-red-600 text-red-600 hover:bg-red-50"
                  size="lg"
                  onClick={() => {
                    document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })
                  }}
                >
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative h-[300px] md:h-[400px] w-full rounded-xl overflow-hidden shadow-xl border-8 border-white">
              <Image
                src="/placeholder.svg?height=400&width=600&text=Hindu+Wedding+Couple+Infographic"
                alt="Infographic showing a traditional Hindu wedding couple in ceremonial attire"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-red-900">Our Matrimony Service</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto mt-4 mb-6"></div>
            <p className="max-w-3xl mx-auto text-gray-600">
              The Hindu Cultural Center's Matrimony Service is dedicated to helping Hindus find compatible life partners
              who share their cultural values, traditions, and aspirations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-red-100 hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-red-900 text-center mb-2">Traditional Values</h3>
                <p className="text-gray-600 text-center">
                  We honor Hindu traditions while connecting compatible individuals based on shared values and beliefs.
                </p>
              </CardContent>
            </Card>

            <Card className="border-red-100 hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-red-900 text-center mb-2">Global Network</h3>
                <p className="text-gray-600 text-center">
                  Connect with potential matches from Nepal and India living across Australia, USA, UK, Canada, and
                  Europe.
                </p>
              </CardContent>
            </Card>

            <Card className="border-red-100 hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-red-900 text-center mb-2">Verified Profiles</h3>
                <p className="text-gray-600 text-center">
                  All profiles undergo thorough verification to ensure authenticity and build trust in our community.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 md:py-16 bg-orange-50">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-red-900">Our Matrimony Platforms</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto mt-4 mb-6"></div>
            <p className="max-w-3xl mx-auto text-gray-600">
              We offer specialized matrimony services tailored to both Nepalese and Indian communities worldwide.
            </p>
          </div>

          <Tabs defaultValue="nepal" className="max-w-5xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="nepal" className="text-lg py-3">
                Nepalese Matrimony
              </TabsTrigger>
              <TabsTrigger value="india" className="text-lg py-3">
                Indian Matrimony
              </TabsTrigger>
            </TabsList>

            {/* Nepalese Matrimony Content */}
            <TabsContent value="nepal" className="border-2 border-red-100 rounded-xl p-4 md:p-6 bg-white">
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div>
                  <h3 className="text-2xl font-bold text-red-900 mb-4">Mero Jivan Sathi</h3>
                  <p className="text-gray-600 mb-6">
                    Exclusively for Nepali Hindus living in Australia, USA, UK, Canada, and Europe. Find your perfect
                    match who shares your Nepali heritage, values, and understands the unique blend of traditions and
                    modern life abroad.
                  </p>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-red-800 mb-3">Why Choose Mero Jivan Sathi?</h4>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>
                          Specialized matching for Nepali diaspora with focus on regional compatibility (Pahadi, Newari,
                          Madhesi, etc.)
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>
                          Cultural compatibility assessment considering both traditional values and modern lifestyle
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>
                          Community events and virtual gatherings to help singles connect in a cultural context
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>
                          Personalized matchmaking assistance with dedicated consultants who understand Nepali culture
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-red-800 mb-3">Special Features</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="flex items-center gap-2 bg-red-50 p-3 rounded-lg">
                        <Users className="h-5 w-5 text-red-600" />
                        <span className="text-sm">5,000+ Active Members</span>
                      </div>
                      <div className="flex items-center gap-2 bg-red-50 p-3 rounded-lg">
                        <Calendar className="h-5 w-5 text-red-600" />
                        <span className="text-sm">Cultural Event Calendar</span>
                      </div>
                      <div className="flex items-center gap-2 bg-red-50 p-3 rounded-lg">
                        <MapPin className="h-5 w-5 text-red-600" />
                        <span className="text-sm">Location-Based Matching</span>
                      </div>
                      <div className="flex items-center gap-2 bg-red-50 p-3 rounded-lg">
                        <Shield className="h-5 w-5 text-red-600" />
                        <span className="text-sm">Identity Verification</span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-red-800 mb-3">Cultural Considerations</h4>
                    <p className="text-gray-600 mb-3">
                      Our platform respects and incorporates important Nepali Hindu traditions in the matchmaking
                      process:
                    </p>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Gotra compatibility checks</li>
                      <li>• Consideration of cultural festivals and auspicious dates</li>
                      <li>• Family involvement options in the matching process</li>
                      <li>• Support for both love and arranged marriage approaches</li>
                    </ul>
                  </div>

                  <Button className="bg-red-600 hover:bg-red-700 w-full md:w-auto" asChild>
                    <a href="https://merojivansathi.com" target="_blank" rel="noopener noreferrer">
                      Visit Mero Jivan Sathi
                    </a>
                  </Button>
                </div>

                <div className="space-y-6">
                  <div className="relative h-[250px] rounded-xl overflow-hidden shadow-lg">
                    <Image
                      src="/placeholder.svg?height=300&width=400&text=Nepali+Wedding+Traditions+Infographic"
                      alt="Infographic illustrating key Nepali Hindu wedding traditions and ceremonies"
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="bg-red-50 p-5 rounded-xl border border-red-100">
                    <h4 className="text-lg font-semibold text-red-800 mb-3">Success Stories</h4>
                    <div className="space-y-4">
                      <div className="bg-white p-4 rounded-lg">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="relative w-10 h-10 rounded-full overflow-hidden">
                            <Image
                              src="/placeholder.svg?height=50&width=50&text=Anisha"
                              alt="Portrait of Anisha, a successful match from our Nepali matrimony service"
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-medium">Anisha & Suraj</p>
                            <p className="text-xs text-gray-500">Sydney, Australia</p>
                          </div>
                          <div className="ml-auto flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 italic">
                          "As Nepalis living in Australia, we wanted to find partners who understood our culture. Mero
                          Jivan Sathi made it possible for us to meet and build our beautiful family."
                        </p>
                      </div>

                      <div className="bg-white p-4 rounded-lg">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="relative w-10 h-10 rounded-full overflow-hidden">
                            <Image
                              src="/placeholder.svg?height=50&width=50&text=Binod"
                              alt="Portrait of Binod, a successful match from our Nepali matrimony service"
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-medium">Binod & Sabina</p>
                            <p className="text-xs text-gray-500">Toronto, Canada</p>
                          </div>
                          <div className="ml-auto flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 italic">
                          "Despite living in different cities, we found each other through Mero Jivan Sathi. The
                          platform's focus on Nepali cultural values helped us connect on a deeper level."
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-red-600 to-red-700 p-5 rounded-xl text-white">
                    <h4 className="text-lg font-semibold mb-2">Ready to find your Jivan Sathi?</h4>
                    <p className="text-sm mb-4">
                      Join thousands of Nepali singles who have found their perfect match through our platform.
                    </p>
                    <div className="flex justify-between items-center">
                      <div className="text-2xl font-bold">50% OFF</div>
                      <p className="text-xs">Limited time offer on premium membership</p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Indian Matrimony Content */}
            <TabsContent value="india" className="border-2 border-red-100 rounded-xl p-4 md:p-6 bg-white">
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div>
                  <h3 className="text-2xl font-bold text-red-900 mb-4">Jivan Sathi India</h3>
                  <p className="text-gray-600 mb-6">
                    Dedicated to Indians around the globe, our platform helps you connect with potential life partners
                    who share your Indian heritage, cultural values, and understand the importance of both tradition and
                    modern aspirations.
                  </p>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-red-800 mb-3">Why Choose Jivan Sathi India?</h4>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>
                          Region and language-specific matching (North Indian, South Indian, Bengali, Gujarati, Punjabi,
                          etc.)
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Horoscope compatibility (Kundali matching) with detailed astrological analysis</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Family background verification and detailed biodata exchange</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Professional matchmaking consultants with expertise in different Indian communities</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-red-800 mb-3">Special Features</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="flex items-center gap-2 bg-red-50 p-3 rounded-lg">
                        <Users className="h-5 w-5 text-red-600" />
                        <span className="text-sm">15,000+ Active Members</span>
                      </div>
                      <div className="flex items-center gap-2 bg-red-50 p-3 rounded-lg">
                        <Calendar className="h-5 w-5 text-red-600" />
                        <span className="text-sm">Astrological Compatibility</span>
                      </div>
                      <div className="flex items-center gap-2 bg-red-50 p-3 rounded-lg">
                        <MapPin className="h-5 w-5 text-red-600" />
                        <span className="text-sm">Community-Based Matching</span>
                      </div>
                      <div className="flex items-center gap-2 bg-red-50 p-3 rounded-lg">
                        <Shield className="h-5 w-5 text-red-600" />
                        <span className="text-sm">Background Verification</span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-red-800 mb-3">Cultural Considerations</h4>
                    <p className="text-gray-600 mb-3">
                      Our platform respects the diversity of Indian traditions in the matchmaking process:
                    </p>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Caste and community preferences (optional)</li>
                      <li>• Dietary preferences (vegetarian, non-vegetarian)</li>
                      <li>• Religious practices and observances</li>
                      <li>• Regional cultural traditions and languages</li>
                      <li>• Modern professional and educational compatibility</li>
                    </ul>
                  </div>

                  <Button className="bg-red-600 hover:bg-red-700 w-full md:w-auto" asChild>
                    <a href="https://jivansathiindia.com" target="_blank" rel="noopener noreferrer">
                      Visit Jivan Sathi India
                    </a>
                  </Button>
                </div>

                <div className="space-y-6">
                  <div className="relative h-[250px] rounded-xl overflow-hidden shadow-lg">
                    <Image
                      src="/placeholder.svg?height=300&width=400&text=Indian+Wedding+Traditions+Infographic"
                      alt="Infographic illustrating key Indian Hindu wedding traditions and ceremonies"
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="bg-red-50 p-5 rounded-xl border border-red-100">
                    <h4 className="text-lg font-semibold text-red-800 mb-3">Success Stories</h4>
                    <div className="space-y-4">
                      <div className="bg-white p-4 rounded-lg">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="relative w-10 h-10 rounded-full overflow-hidden">
                            <Image
                              src="/placeholder.svg?height=50&width=50&text=Priya"
                              alt="Portrait of Priya, a successful match from our Indian matrimony service"
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-medium">Priya & Rahul</p>
                            <p className="text-xs text-gray-500">New York, USA</p>
                          </div>
                          <div className="ml-auto flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 italic">
                          "We were both living in the US but wanted to find someone who shared our Indian values. Jivan
                          Sathi India helped us connect, and we're now happily married for 2 years!"
                        </p>
                      </div>

                      <div className="bg-white p-4 rounded-lg">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="relative w-10 h-10 rounded-full overflow-hidden">
                            <Image
                              src="/placeholder.svg?height=50&width=50&text=Aditya"
                              alt="Portrait of Aditya, a successful match from our Indian matrimony service"
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-medium">Aditya & Meera</p>
                            <p className="text-xs text-gray-500">London, UK</p>
                          </div>
                          <div className="ml-auto flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 italic">
                          "The regional matching feature helped us find each other despite being from different states
                          in India. Now we celebrate both our cultural traditions together."
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-red-600 to-red-700 p-5 rounded-xl text-white">
                    <h4 className="text-lg font-semibold mb-2">Find your perfect match today!</h4>
                    <p className="text-sm mb-4">
                      Join our community of Indian singles from around the world looking for meaningful relationships.
                    </p>
                    <div className="flex justify-between items-center">
                      <div className="text-2xl font-bold">FREE</div>
                      <p className="text-xs">Profile creation and basic matching</p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Process Section */}
      <section id="how-it-works" className="py-12 md:py-16 bg-white">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-red-900">How It Works</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto mt-4 mb-6"></div>
            <p className="max-w-3xl mx-auto text-gray-600">
              Our simple 4-step process helps you find your perfect match with ease.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 relative">
                <span className="text-xl font-bold text-red-600">1</span>
                <div className="absolute w-full h-1 bg-red-200 right-[-50%] top-1/2 hidden md:block"></div>
              </div>
              <h3 className="font-bold text-lg mb-2 text-red-900">Register</h3>
              <p className="text-gray-600">
                Create your detailed profile with personal information, preferences, and photos
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 relative">
                <span className="text-xl font-bold text-red-600">2</span>
                <div className="absolute w-full h-1 bg-red-200 right-[-50%] top-1/2 hidden md:block"></div>
              </div>
              <h3 className="font-bold text-lg mb-2 text-red-900">Browse</h3>
              <p className="text-gray-600">
                Explore profiles that match your preferences, cultural background, and values
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 relative">
                <span className="text-xl font-bold text-red-600">3</span>
                <div className="absolute w-full h-1 bg-red-200 right-[-50%] top-1/2 hidden md:block"></div>
              </div>
              <h3 className="font-bold text-lg mb-2 text-red-900">Connect</h3>
              <p className="text-gray-600">
                Initiate conversations with potential matches through our secure messaging system
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-red-600">4</span>
              </div>
              <h3 className="font-bold text-lg mb-2 text-red-900">Meet</h3>
              <p className="text-gray-600">
                Take the next step and meet your potential life partner with family involvement if desired
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-16 bg-red-600 text-white">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-2">10,000+</h3>
              <p className="text-red-100">Registered Members</p>
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-2">5,000+</h3>
              <p className="text-red-100">Successful Matches</p>
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-2">15+</h3>
              <p className="text-red-100">Countries</p>
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-2">98%</h3>
              <p className="text-red-100">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cultural Significance */}
      <section className="py-12 md:py-16 bg-orange-50">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-red-900">Cultural Significance</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto mt-4 mb-6"></div>
            <p className="max-w-3xl mx-auto text-gray-600">
              We understand the importance of cultural traditions in Hindu marriages and incorporate these values in our
              matchmaking process.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-red-100">
                <h3 className="text-xl font-bold text-red-900 mb-3">Nepalese Wedding Traditions</h3>
                <p className="text-gray-600 mb-4">
                  Nepali Hindu weddings blend ancient Vedic rituals with unique regional customs. From Swayamvar to
                  Sindoor Daan, these ceremonies celebrate the sacred union of two souls and families.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Kanyadan - The giving away of the bride by her father</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Swayamvar - The bride's choice of her groom</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Sindoor Daan - Application of vermilion powder</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Saptapadi - Seven steps taken together</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-red-100">
                <h3 className="text-xl font-bold text-red-900 mb-3">Indian Wedding Traditions</h3>
                <p className="text-gray-600 mb-4">
                  Indian Hindu weddings vary widely across regions but share core rituals that celebrate the union. From
                  Mehndi to Mangalsutra, these ceremonies represent the rich cultural heritage of India.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Haldi - Turmeric ceremony for purification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Mehndi - Decorative henna application</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Mangalsutra - Sacred necklace symbolizing marriage</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Pheras - Sacred vows around the holy fire</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="relative h-[200px] rounded-xl overflow-hidden shadow-lg">
                <Image
                  src="/placeholder.svg?height=300&width=500&text=Hindu+Wedding+Rituals+Infographic"
                  alt="Infographic showing the step-by-step process of traditional Hindu wedding rituals"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h3 className="text-xl font-bold text-red-900 mb-3">Our Cultural Commitment</h3>
                <p className="text-gray-600 mb-4">
                  At Hindu Cultural Center, we are committed to preserving and honoring our rich cultural heritage while
                  helping you find your perfect life partner.
                </p>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>We provide resources on traditional wedding customs and rituals</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Our matchmaking considers cultural compatibility and family values</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>We organize cultural events to help singles connect in traditional settings</span>
                  </li>
                </ul>
              </div>

              <div className="relative h-[200px] rounded-xl overflow-hidden shadow-lg">
                <Image
                  src="/placeholder.svg?height=300&width=500&text=Modern+Hindu+Wedding+Infographic"
                  alt="Infographic showing how modern Hindu couples blend traditional and contemporary wedding elements"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container px-4 mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-red-900 mb-4">Begin Your Journey Today</h2>
            <p className="text-gray-600 mb-8">
              Take the first step towards finding your perfect life partner who shares your cultural values and
              traditions. Our platforms are designed to help you connect with compatible matches from your community.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 max-w-md mx-auto">
              <Button className="bg-red-600 hover:bg-red-700" size="lg" asChild>
                <a href="https://merojivansathi.com" target="_blank" rel="noopener noreferrer">
                  For Nepalese
                </a>
              </Button>
              <Button className="bg-red-600 hover:bg-red-700" size="lg" asChild>
                <a href="https://jivansathiindia.com" target="_blank" rel="noopener noreferrer">
                  For Indians
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-form" className="py-12 md:py-16 bg-orange-50">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-red-900">Contact Us</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto mt-4 mb-6"></div>
            <p className="max-w-3xl mx-auto text-gray-600">
              Please provide your details to help us find your perfect match. All information is kept confidential.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Card className="border-red-100">
              <CardContent className="pt-6">
                <form className="space-y-6" onSubmit={handleSubmit}>
                  {/* Personal Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-red-800 mb-4">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="firstName" className="text-sm font-medium">
                          First Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="firstName"
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          placeholder="Enter your first name"
                          required
                          value={formData.firstName}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="lastName" className="text-sm font-medium">
                          Last Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="lastName"
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          placeholder="Enter your last name"
                          required
                          value={formData.lastName}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium">
                          Email <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          placeholder="Enter your email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="age" className="text-sm font-medium">
                          Age <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="age"
                          type="number"
                          min="18"
                          max="99"
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          placeholder="Enter your age"
                          required
                          value={formData.age}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="height" className="text-sm font-medium">
                          Height <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="height"
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          placeholder="e.g., 5'8&quot; or 173 cm"
                          required
                          value={formData.height}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Cultural Background */}
                  <div>
                    <h3 className="text-lg font-semibold text-red-800 mb-4">Cultural Background</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="caste" className="text-sm font-medium">
                          Caste <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="caste"
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          placeholder="Enter your caste"
                          required
                          value={formData.caste}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="gotra" className="text-sm font-medium">
                          Gotra <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="gotra"
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          placeholder="Enter your gotra"
                          required
                          value={formData.gotra}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <label htmlFor="familyBackground" className="text-sm font-medium">
                          Family Background <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          id="familyBackground"
                          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          placeholder="Brief description of your family background"
                          required
                          value={formData.familyBackground}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Education & Profession */}
                  <div>
                    <h3 className="text-lg font-semibold text-red-800 mb-4">Education & Profession</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="education" className="text-sm font-medium">
                          Education <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="education"
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          placeholder="Highest qualification"
                          required
                          value={formData.education}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="profession" className="text-sm font-medium">
                          Profession <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="profession"
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          placeholder="Current profession"
                          required
                          value={formData.profession}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Address Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-red-800 mb-4">Address Information</h3>
                    <div className="grid grid-cols-1 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="presentAddress" className="text-sm font-medium">
                          Present Address <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          id="presentAddress"
                          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          placeholder="Your current address"
                          required
                          value={formData.presentAddress}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="permanentAddress" className="text-sm font-medium">
                          Permanent Address <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          id="permanentAddress"
                          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          placeholder="Your permanent address"
                          required
                          value={formData.permanentAddress}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="visaStatus" className="text-sm font-medium">
                          Visa Status <span className="text-xs text-gray-500">(optional)</span>
                        </label>
                        <input
                          id="visaStatus"
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          placeholder="Your visa status if applicable"
                          value={formData.visaStatus}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Additional Information */}
                  <div className="space-y-2">
                    <label htmlFor="additionalInfo" className="text-sm font-medium">
                      Additional Information <span className="text-xs text-gray-500">(optional)</span>
                    </label>
                    <textarea
                      id="additionalInfo"
                      className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      placeholder="Any other information you would like to share"
                      value={formData.additionalInfo}
                      onChange={handleInputChange}
                    />
                  </div>

                  {/* Matrimony Type Selection */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      Matrimony Type <span className="text-red-500">*</span>
                    </label>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="flex items-center space-x-2">
                        <input
                          type="radio"
                          id="nepalese"
                          name="matrimonyType"
                          className="h-4 w-4 text-red-600"
                          checked={formData.matrimonyType === "Nepalese"}
                          onChange={() => handleMatrimonyTypeChange("Nepalese")}
                        />
                        <label htmlFor="nepalese" className="text-sm font-medium">
                          Nepalese Matrimony
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="radio"
                          id="indian"
                          name="matrimonyType"
                          className="h-4 w-4 text-red-600"
                          checked={formData.matrimonyType === "Indian"}
                          onChange={() => handleMatrimonyTypeChange("Indian")}
                        />
                        <label htmlFor="indian" className="text-sm font-medium">
                          Indian Matrimony
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Button type="submit" className="w-full bg-red-600 hover:bg-red-700">
                      Submit via WhatsApp
                    </Button>
                    <p className="text-xs text-center mt-2 text-gray-500">
                      Your information will be sent to our WhatsApp number for personalized assistance
                    </p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
