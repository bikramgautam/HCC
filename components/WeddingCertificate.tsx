"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  CalendarIcon,
  CheckCircle,
  HelpCircle,
  PhoneIcon as WhatsApp,
  HeartIcon,
  Package,
  Sparkles,
  MapPin,
  User,
  Calendar,
  Phone,
} from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"

export default function WeddingCertificationForm() {
  const [formData, setFormData] = useState({
    brideName: "",
    groomName: "",
    weddingDate: "",
    weddingLocation: "",
    phone: "",
    address: "",
    additionalInfo: "",
  })

  const [showConfirmation, setShowConfirmation] = useState(false)
  const [animateHearts, setAnimateHearts] = useState(false)

  const whatsappNumber = "+18045647610"

  useEffect(() => {
    // Trigger heart animation periodically
    const interval = setInterval(() => {
      setAnimateHearts(true)
      setTimeout(() => setAnimateHearts(false), 2000)
    }, 8000)

    return () => clearInterval(interval)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [id.replace(/-([a-z])/g, (g) => g[1].toUpperCase())]: value,
    }))
  }

  const createWhatsAppLink = () => {
    const message = `
*Wedding Certificate Request*
---------------------------
*Bride:* ${formData.brideName}
*Groom:* ${formData.groomName}
*Wedding Date:* ${formData.weddingDate}
*Location:* ${formData.weddingLocation}
*Phone:* ${formData.phone}
*Address:* ${formData.address}
*Additional Info:* ${formData.additionalInfo}
    `.trim()

    return `https://wa.me/${whatsappNumber.replace(/\+/g, "")}?text=${encodeURIComponent(message)}`
  }

  const handleWhatsAppClick = () => {
    // Open WhatsApp in a new tab
    window.open(createWhatsAppLink(), "_blank")
    // Show confirmation dialog
    setShowConfirmation(true)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-50 via-amber-50 to-teal-50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-purple-200 opacity-20 animate-pulse-slow"></div>
        <div className="absolute top-1/4 -right-20 w-40 h-40 rounded-full bg-teal-200 opacity-20 animate-pulse-slow delay-1000"></div>
        <div className="absolute bottom-20 left-10 w-32 h-32 rounded-full bg-amber-300 opacity-20 animate-pulse-slow delay-2000"></div>

        {/* Floating elements */}
        <div className="absolute top-1/3 left-1/4 w-6 h-6 rounded-full bg-amber-400 opacity-30 animate-float"></div>
        <div className="absolute top-2/3 right-1/3 w-4 h-4 rounded-full bg-purple-400 opacity-30 animate-float delay-1000"></div>
        <div className="absolute bottom-1/4 right-1/4 w-5 h-5 rounded-full bg-teal-400 opacity-30 animate-float delay-2000"></div>

        {/* Animated hearts */}
        {animateHearts && (
          <>
            <div className="absolute bottom-0 left-1/4 animate-fly-up-1">
              <HeartIcon className="h-4 w-4 text-pink-400 opacity-70" />
            </div>
            <div className="absolute bottom-0 left-1/3 animate-fly-up-2 delay-300">
              <HeartIcon className="h-5 w-5 text-red-400 opacity-70" />
            </div>
            <div className="absolute bottom-0 left-1/2 animate-fly-up-1 delay-600">
              <HeartIcon className="h-4 w-4 text-pink-400 opacity-70" />
            </div>
            <div className="absolute bottom-0 left-2/3 animate-fly-up-2 delay-900">
              <HeartIcon className="h-5 w-5 text-red-400 opacity-70" />
            </div>
            <div className="absolute bottom-0 left-3/4 animate-fly-up-1 delay-1200">
              <HeartIcon className="h-4 w-4 text-pink-400 opacity-70" />
            </div>
          </>
        )}
      </div>

      <Card className="w-full max-w-3xl border-0 shadow-xl overflow-hidden transform transition-all hover:shadow-2xl relative z-10 bg-white/95 backdrop-blur-sm">
        <div className="bg-gradient-to-r from-amber-700 via-amber-800 to-amber-700 p-6 text-white text-center relative">
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-4 left-4">
              <HeartIcon className="h-8 w-8 text-purple-300 opacity-50" />
            </div>
            <div className="absolute bottom-4 right-4">
              <HeartIcon className="h-8 w-8 text-teal-300 opacity-50" />
            </div>
          </div>

          <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden">
            <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 rotate-45 bg-pink-500 text-white text-xs font-bold py-1 w-32 text-center">
              Official
            </div>
          </div>

          <Sparkles className="h-6 w-6 text-amber-300 inline-block mr-2 animate-pulse" />
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2 tracking-wide inline-flex items-center justify-center">
            Wedding Certification
            <Sparkles className="h-6 w-6 text-amber-300 inline-block ml-2 animate-pulse" />
          </h1>
          <p className="text-amber-200 italic mt-1">Celebrate your love with an official certificate</p>
          <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2">
            <div className="bg-white p-2 rounded-full shadow-lg">
              <HeartIcon className="h-6 w-6 text-pink-500" />
            </div>
          </div>
        </div>

        <div className="p-6 md:p-8 bg-white">
          <form className="space-y-6 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2 group">
                <Label
                  htmlFor="bride-name"
                  className="group-hover:text-pink-600 transition-colors flex items-center gap-2"
                >
                  <User className="h-4 w-4 text-pink-500" />
                  Bride's Full Name
                </Label>
                <Input
                  id="bride-name"
                  placeholder="Enter bride's full name"
                  required
                  className="border-amber-200 focus:border-pink-400 focus:ring-pink-200 transition-all"
                  value={formData.brideName}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2 group">
                <Label
                  htmlFor="groom-name"
                  className="group-hover:text-pink-600 transition-colors flex items-center gap-2"
                >
                  <User className="h-4 w-4 text-pink-500" />
                  Groom's Full Name
                </Label>
                <Input
                  id="groom-name"
                  placeholder="Enter groom's full name"
                  required
                  className="border-amber-200 focus:border-pink-400 focus:ring-pink-200 transition-all"
                  value={formData.groomName}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2 group">
                <Label
                  htmlFor="wedding-date"
                  className="group-hover:text-teal-600 transition-colors flex items-center gap-2"
                >
                  <Calendar className="h-4 w-4 text-teal-500" />
                  Wedding Date
                </Label>
                <div className="relative">
                  <Input
                    id="wedding-date"
                    type="date"
                    required
                    className="border-amber-200 focus:border-teal-400 focus:ring-teal-200 transition-all"
                    value={formData.weddingDate}
                    onChange={handleChange}
                  />
                  <CalendarIcon className="absolute right-3 top-2.5 h-5 w-5 text-teal-600 opacity-70" />
                </div>
              </div>

              <div className="space-y-2 group">
                <Label
                  htmlFor="wedding-location"
                  className="group-hover:text-teal-600 transition-colors flex items-center gap-2"
                >
                  <MapPin className="h-4 w-4 text-teal-500" />
                  Wedding Location
                </Label>
                <Input
                  id="wedding-location"
                  placeholder="City, State, Country"
                  required
                  className="border-amber-200 focus:border-teal-400 focus:ring-teal-200 transition-all"
                  value={formData.weddingLocation}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2 group">
                <Label htmlFor="phone" className="group-hover:text-amber-800 transition-colors flex items-center gap-2">
                  <WhatsApp className="h-4 w-4 text-green-500" />
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Your contact number"
                  required
                  className="border-amber-200 focus:border-amber-500 focus:ring-amber-200 transition-all"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2 group">
              <Label
                htmlFor="address"
                className="group-hover:text-purple-600 transition-colors flex items-center gap-2"
              >
                <MapPin className="h-4 w-4 text-purple-500" />
                Address
              </Label>
              <Textarea
                id="address"
                placeholder="Enter your complete address"
                className="min-h-[80px] border-amber-200 focus:border-purple-400 focus:ring-purple-200 transition-all"
                required
                value={formData.address}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2 group">
              <Label
                htmlFor="additional-info"
                className="group-hover:text-teal-600 transition-colors flex items-center gap-2"
              >
                <HelpCircle className="h-4 w-4 text-teal-500" />
                Additional Information (Optional)
              </Label>
              <Textarea
                id="additional-info"
                placeholder="Any special requests or information we should know"
                className="min-h-[80px] border-amber-200 focus:border-teal-400 focus:ring-teal-200 transition-all"
                value={formData.additionalInfo}
                onChange={handleChange}
              />
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-100 p-4 rounded-lg border border-pink-200 transform transition-all hover:scale-[1.01] hover:shadow-md">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-pink-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-medium text-pink-900">Delivery Confirmation</h3>
                  <p className="text-sm text-pink-700 mt-1">
                    Once your application is submitted, you will receive a confirmation call from our team within an
                    hour.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-teal-50 to-teal-100 p-4 rounded-lg border border-teal-200 transform transition-all hover:scale-[1.01] hover:shadow-md">
              <div className="flex items-start space-x-3">
                <HelpCircle className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-medium text-teal-900">User Guide</h3>
                  <p className="text-sm text-teal-700 mt-1">
                    Fill out all required fields and click the WhatsApp button below. All your details will be
                    automatically included in your message. Our team will process your request promptly.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-center pt-2">
              <Button
                type="button"
                onClick={handleWhatsAppClick}
                className="w-full max-w-md bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white transition-all hover:shadow-lg transform hover:-translate-y-0.5 text-lg py-6 rounded-xl relative overflow-hidden group"
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute inset-0 bg-white/10"></div>
                </div>
                <WhatsApp className="mr-2 h-5 w-5" />
                Apply via WhatsApp
              </Button>
            </div>
          </form>
        </div>
      </Card>

      {/* Delivery Confirmation Dialog */}
      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent className="sm:max-w-md bg-gradient-to-b from-white to-amber-50">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl font-serif text-amber-800 flex items-center justify-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-600" />
              Delivery Confirmation
              <Sparkles className="h-5 w-5 text-amber-600" />
            </DialogTitle>
            <DialogDescription className="text-center">
              Your wedding certificate request has been initiated
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <div className="bg-gradient-to-r from-amber-50 to-amber-100 p-4 rounded-lg border border-amber-200 shadow-inner">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center shadow-lg">
                  <Package className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-medium text-amber-900">Your Certificate is Being Processed</h3>
                <p className="text-amber-700">
                  Thank you for submitting your wedding certificate request via WhatsApp. Our team will call you within
                  an hour to confirm your details.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-pink-50 to-purple-50 p-3 rounded-lg border border-pink-200 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow">
                <Phone className="h-6 w-6 text-pink-600 mb-2" />
                <h4 className="text-sm font-medium text-pink-900">Confirmation Call</h4>
                <p className="text-xs text-pink-700">Within an hour</p>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-yellow-50 p-3 rounded-lg border border-amber-200 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow">
                <WhatsApp className="h-6 w-6 text-green-600 mb-2" />
                <h4 className="text-sm font-medium text-amber-900">WhatsApp Support</h4>
                <p className="text-xs text-amber-700">{whatsappNumber}</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <Button
              onClick={() => setShowConfirmation(false)}
              className="bg-gradient-to-r from-amber-600 to-amber-800 hover:from-amber-700 hover:to-amber-900 text-white px-8 py-2 rounded-full"
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
