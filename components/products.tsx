"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronDown, Search, Star, Heart, Check, Truck, Shield, CheckCircle2, X, Calendar, Clock } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function AstrologyEcommerce() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedProduct, setSelectedProduct] = useState<{
    id: number
    name: string
    description: string
    price: number
    category: string
    rating: number
    reviews: number
    image: string
    badge?: string
    stock: number
    fastDelivery?: boolean
    tags: string[]
  } | null>(null)
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
    address: "",
  })
  const [orderSuccess, setOrderSuccess] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [showOrderConfirmation, setShowOrderConfirmation] = useState(false)
  const [activeTag, setActiveTag] = useState("")

  // Reset scroll position when dialog opens
  useEffect(() => {
    if (isDialogOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [isDialogOpen])

  const categories = ["All", "Puja Items", "Wedding", "Zodiac Jewelry", "Paintings", "Books", "Cloth"]

  const popularTags = ["Bestseller", "New Arrival", "Limited Edition", "Organic", "Handcrafted"]

  const products = [
    {
      id: 1,
      name: "Brass Puja Thali Set",
      description:
        "Complete brass thali set for daily puja rituals. Includes diya, bell, and small containers for sacred items.",
      price: 24.99,
      category: "Puja Items",
      rating: 4.8,
      reviews: 127,
      image: "/placeholder.svg?height=200&width=200&text=Puja+Set",
      badge: "Bestseller",
      stock: 15,
      fastDelivery: true,
      tags: ["Bestseller", "New Arrival"],
    },
    {
      id: 2,
      name: "Silver Plated Kalash",
      description:
        "Beautifully crafted silver plated kalash for sacred ceremonies. Essential for most Hindu rituals and prayers.",
      price: 19.95,
      category: "Puja Items",
      rating: 4.9,
      reviews: 342,
      image: "/placeholder.svg?height=200&width=200&text=Kalash",
      badge: "Top Rated",
      stock: 23,
      fastDelivery: true,
      tags: ["Bestseller"],
    },
    {
      id: 3,
      name: "Zodiac Pendant Necklace",
      description:
        "Personalized zodiac sign pendant in sterling silver. A beautiful way to connect with your astrological identity.",
      price: 34.5,
      category: "Zodiac Jewelry",
      rating: 4.7,
      reviews: 89,
      image: "/placeholder.svg?height=200&width=200&text=Jewelry",
      stock: 7,
      tags: ["Handcrafted"],
    },
    {
      id: 4,
      name: "Sandalwood Incense Sticks",
      description:
        "Premium sandalwood incense sticks for puja and meditation. Creates a calming atmosphere for spiritual practices.",
      price: 12.99,
      category: "Puja Items",
      rating: 4.6,
      reviews: 215,
      image: "/placeholder.svg?height=200&width=200&text=Incense",
      badge: "Organic",
      stock: 42,
      fastDelivery: true,
      tags: ["Organic", "New Arrival"],
    },
    {
      id: 5,
      name: "Bhagavad Gita Illustrated",
      description:
        "Beautifully illustrated edition of the Bhagavad Gita with detailed commentary. Perfect for spiritual study.",
      price: 29.99,
      category: "Books",
      rating: 4.5,
      reviews: 67,
      image: "/placeholder.svg?height=200&width=200&text=Book",
      stock: 19,
      tags: ["New Arrival"],
    },
    {
      id: 6,
      name: "Wedding Garland Set",
      description:
        "Traditional wedding garland set (Jaimala) with premium artificial flowers. Essential for Hindu wedding ceremonies.",
      price: 49.99,
      category: "Wedding",
      rating: 4.8,
      reviews: 103,
      image: "/placeholder.svg?height=200&width=200&text=Garland",
      badge: "Limited Edition",
      stock: 5,
      tags: ["Limited Edition", "Handcrafted"],
    },
    {
      id: 7,
      name: "Brass Ganesh Murti",
      description: "Intricately designed brass Ganesh statue for home or temple. Symbol of wisdom and prosperity.",
      price: 18.99,
      category: "Puja Items",
      rating: 4.7,
      reviews: 156,
      image: "/placeholder.svg?height=200&width=200&text=Ganesh",
      stock: 31,
      fastDelivery: true,
      tags: ["Bestseller"],
    },
    {
      id: 8,
      name: "Shree Ganesh Painting",
      description:
        "Beautiful hand-painted Lord Ganesh artwork at acrylic color on Canvas. Adds divine energy and aesthetic beauty to your home.",
      price: 22.95,
      category: "Paintings",
      rating: 4.6,
      reviews: 78,
      image: "/Paintings/painting 1.jpg?height=200&width=200&text=Painting",
      stock: 14,
      tags: ["New Arrival"],
    },
    {
      id: 9,
      name: "Zodiac Constellation Bracelet",
      description: "Adjustable bracelet with zodiac constellation. Elegant design that connects you to your star sign.",
      price: 29.99,
      category: "Zodiac Jewelry",
      rating: 4.8,
      reviews: 92,
      image: "/placeholder.svg?height=200&width=200&text=Bracelet",
      badge: "Handcrafted",
      stock: 9,
      fastDelivery: true,
      tags: ["Handcrafted", "Limited Edition"],
    },
    {
      id: 10,
      name: "Copper Puja Bell",
      description:
        "Traditional copper bell with wooden handle for aarti and rituals. Creates auspicious sound during prayers.",
      price: 14.99,
      category: "Puja Items",
      rating: 4.9,
      reviews: 187,
      image: "/placeholder.svg?height=200&width=200&text=Bell",
      badge: "Eco-Friendly",
      stock: 27,
      tags: ["Organic"],
    },
    {
      id: 11,
      name: "Ramayana Illustrated Edition",
      description:
        "Complete illustrated Ramayana with beautiful artwork and detailed storytelling. A treasure for every home.",
      price: 32.5,
      category: "Books",
      rating: 4.7,
      reviews: 54,
      image: "/placeholder.svg?height=200&width=200&text=Ramayana",
      stock: 11,
      tags: ["Bestseller"],
    },
    {
      id: 12,
      name: "Bridal Mehendi Stencil Kit",
      description: "Complete mehendi stencil kit for bridal designs. Includes multiple patterns and applicator.",
      price: 19.99,
      category: "Wedding",
      rating: 4.5,
      reviews: 76,
      image: "/placeholder.svg?height=200&width=200&text=Mehendi",
      stock: 18,
      fastDelivery: true,
      tags: ["Handcrafted", "Organic"],
    },
    {
      id: 13,
      name: "Silver Pooja Diya",
      description: "Beautifully crafted silver diya for daily puja. Durable and elegant design for long-lasting use.",
      price: 15.99,
      category: "Puja Items",
      rating: 4.6,
      reviews: 112,
      image: "/placeholder.svg?height=200&width=200&text=Diya",
      stock: 24,
      tags: ["New Arrival"],
    },
    {
      id: 14,
      name: "OM Painting",
      description: "Vibration of OM on paper. Perfect for home or office.",
      price: 24.95,
      category: "Paintings",
      rating: 4.4,
      reviews: 43,
      image: "/Paintings/painting 2.jpg?height=200&width=200&text=Lakshmi",
      stock: 7,
      tags: ["Limited Edition"],
    },
    {
      id: 15,
      name: "Zodiac Birthstone Ring",
      description:
        "Adjustable ring with your zodiac birthstone. Elegant design that connects you to your astrological influences.",
      price: 39.99,
      category: "Zodiac Jewelry",
      rating: 4.8,
      reviews: 68,
      image: "/placeholder.svg?height=200&width=200&text=Ring",
      badge: "Bestseller",
      stock: 13,
      fastDelivery: true,
      tags: ["Bestseller", "Handcrafted"],
    },
    {
      id: 16,
      name: "Rudraksha Mala",
      description:
        "108 bead Rudraksha mala for japa meditation and spiritual practices. Sacred beads with powerful energy.",
      price: 17.99,
      category: "Puja Items",
      rating: 4.7,
      reviews: 94,
      image: "/placeholder.svg?height=200&width=200&text=Rudraksha",
      stock: 21,
      tags: ["Organic"],
    },
    {
      id: 17,
      name: "Vedic Astrology Guide",
      description:
        "Comprehensive guide to Vedic astrology with planetary charts and interpretations. Essential for astrology enthusiasts.",
      price: 27.5,
      category: "Books",
      rating: 4.6,
      reviews: 37,
      image: "/placeholder.svg?height=200&width=200&text=Astrology",
      stock: 9,
      tags: ["New Arrival"],
    },
    {
      id: 18,
      name: "Wedding Ceremony Kit",
      description:
        "Complete wedding ceremony kit with all essential items for Hindu rituals. Includes havan samagri and more.",
      price: 42.99,
      category: "Wedding",
      rating: 4.9,
      reviews: 128,
      image: "/placeholder.svg?height=200&width=200&text=Wedding",
      badge: "Top Rated",
      stock: 16,
      fastDelivery: true,
      tags: ["Bestseller", "Handcrafted"],
    },
    {
      id: 19,
      name: "Lord Buddha Painting",
      description: "Lord Buddha art for peace made on acrylic on Canvas.",
      price: 29.99,
      category: "Paintings",
      rating: 4.8,
      reviews: 73,
      image: "/Paintings/painting 3.jpg?height=200&width=200&text=Mandala",
      stock: 8,
      tags: ["Limited Edition"],
    },
    {
      id: 20,
      name: "Silk Dhoti Kurta Set",
      description: "Premium silk dhoti kurta set for special occasions. Traditional attire with modern comfort.",
      price: 59.95,
      category: "Cloth",
      rating: 4.5,
      reviews: 52,
      image: "/placeholder.svg?height=200&width=200&text=Dhoti",
      stock: 11,
      tags: ["New Arrival"],
    },
    {
      id: 21,
      name: "Zodiac Charm Bracelet",
      description:
        "Gold-plated bracelet with zodiac charms. A beautiful way to carry your astrological identity with you.",
      price: 45.99,
      category: "Zodiac Jewelry",
      rating: 4.7,
      reviews: 64,
      image: "/placeholder.svg?height=200&width=200&text=Charm",
      stock: 7,
      tags: ["Handcrafted"],
    },
    {
      id: 22,
      name: "Brass Aarti Lamp",
      description: "Traditional brass aarti lamp with multiple wicks. Essential for evening prayers and ceremonies.",
      price: 13.99,
      category: "Puja Items",
      rating: 4.6,
      reviews: 109,
      image: "/placeholder.svg?height=200&width=200&text=Lamp",
      badge: "Organic",
      stock: 32,
      fastDelivery: true,
      tags: ["Organic", "New Arrival"],
    },
    {
      id: 23,
      name: "Upanishads Collection",
      description: "Complete collection of major Upanishads with Sanskrit text and English translation.",
      price: 23.5,
      category: "Books",
      rating: 4.4,
      reviews: 28,
      image: "/placeholder.svg?height=200&width=200&text=Upanishads",
      stock: 14,
      tags: ["New Arrival"],
    },
    {
      id: 24,
      name: "Banarasi Silk Saree",
      description:
        "Authentic Banarasi silk saree with intricate zari work. Perfect for weddings and special occasions.",
      price: 89.99,
      category: "Cloth",
      rating: 4.8,
      reviews: 87,
      image: "/placeholder.svg?height=200&width=200&text=Saree",
      stock: 19,
      tags: ["Handcrafted", "Organic"],
    },
    {
      id: 25,
      name: "Silver Puja Spoon Set",
      description: "Set of silver spoons for puja offerings. Includes 5 spoons of different sizes for various rituals.",
      price: 22.99,
      category: "Puja Items",
      rating: 4.9,
      reviews: 143,
      image: "/placeholder.svg?height=200&width=200&text=Spoons",
      badge: "Bestseller",
      stock: 6,
      fastDelivery: true,
      tags: ["Bestseller", "Limited Edition"],
    },
    {
      id: 26,
      name: "Composition of Visions",
      description: "Three visions of our life acrylic painting on Canvas . Brings peace and spiritual energy to your space.",
      price: 26.95,
      category: "Paintings",
      rating: 4.7,
      reviews: 59,
      image: "/Paintings/painting 4.jpg?height=200&width=200&text=Shiva",
      stock: 12,
      tags: ["New Arrival"],
    },
    {
      id: 27,
      name: "Zodiac Constellation Earrings",
      description: "Delicate earrings with zodiac constellations. Sterling silver with cubic zirconia stars.",
      price: 32.99,
      category: "Zodiac Jewelry",
      rating: 4.6,
      reviews: 47,
      image: "/placeholder.svg?height=200&width=200&text=Earrings",
      stock: 9,
      tags: ["Handcrafted"],
    },
    {
      id: 28,
      name: "Men's Kurta Pajama Set",
      description: "Comfortable cotton kurta pajama set for men. Perfect for festivals, ceremonies, and daily wear.",
      price: 35.99,
      category: "Cloth",
      rating: 4.5,
      reviews: 83,
      image: "/placeholder.svg?height=200&width=200&text=Kurta",
      stock: 23,
      tags: ["Organic"],
    },
    {
      id: 29,
      name: "Pain of our lives",
      description: "Pain of life in remote Nepali community. Reflects many family's pain.",
      price: 26.95,
      category: "Paintings",
      rating: 4.7,
      reviews: 59,
      image: "/Paintings/painting 5.jpg?height=200&width=200&text=Shiva",
      stock: 12,
      tags: ["New Arrival"],
    },
    {
      id: 30,
      name: "Sad Reality",
      description: "Sadnedd and pain in Nepalese lives. Reflects many Nepalese remote families.",
      price: 26.95,
      category: "Paintings",
      rating: 4.7,
      reviews: 59,
      image: "/Paintings/painting 6.jpg?height=200&width=200&text=Shiva",
      stock: 12,
      tags: ["New Arrival"],
    },
    {
      id: 31,
      name: "Thanka Painting",
      description: "Nepali Traditional painting made on paper. Brings peace and spiritual energy to your space.",
      price: 26.95,
      category: "Paintings",
      rating: 4.7,
      reviews: 59,
      image: "/Paintings/painting 7.jpg?height=200&width=200&text=Shiva",
      stock: 12,
      tags: ["New Arrival"],
    }
  ]

  const handleWhatsAppOrder = () => {
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.address) {
      alert("Please fill in all required fields")
      return
    }

    // Calculate estimated delivery date (3-5 business days from now)
    const today = new Date()
    const deliveryDate = new Date(today)
    deliveryDate.setDate(today.getDate() + (selectedProduct?.fastDelivery ? 2 : 5))

    // Format the delivery date
    const formattedDeliveryDate = deliveryDate.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    })

    const message = `Hello, I'd like to order:

*${selectedProduct?.name}* - $${selectedProduct?.price.toFixed(2)}

Customer Details:
Name: ${customerInfo.name}
Phone: ${customerInfo.phone}
Shipping Address: ${customerInfo.address}

Estimated Delivery: ${formattedDeliveryDate}
Order Reference: HCC-${Math.floor(100000 + Math.random() * 900000)}

Thank you for your order!`

    const whatsappUrl = `https://wa.me/+18045647610?text=${encodeURIComponent(message)}`

    // Show success message
    setOrderSuccess(true)
    setShowOrderConfirmation(true)

    // Open WhatsApp in a new window
    window.open(whatsappUrl, "_blank")
  }

  const resetForm = () => {
    setCustomerInfo({
      name: "",
      phone: "",
      address: "",
    })
    setOrderSuccess(false)
    setShowOrderConfirmation(false)
  }

  const handleTagClick = (tag: string) => {
    if (activeTag === tag) {
      setActiveTag("") // Clear the tag filter if clicking the active tag
    } else {
      setActiveTag(tag) // Set the new tag filter
    }
  }

  const filteredProducts = products
    .filter((product) => activeCategory === "All" || product.category === activeCategory)
    .filter((product) => activeTag === "" || (product.tags && product.tags.includes(activeTag)))
    .filter(
      (product) =>
        searchQuery === "" ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()),
    )

  // Calculate estimated delivery date
  const getEstimatedDelivery = (fastDelivery: boolean) => {
    const today = new Date()
    const deliveryDate = new Date(today)
    deliveryDate.setDate(today.getDate() + (fastDelivery ? 2 : 5))

    return deliveryDate.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    })
  }

  // Product card component for reuse
  const ProductCard = ({ product }: { product: typeof products[number] }) => (
    <Card className="group overflow-hidden border-2 border-[#232f3e] hover:border-[#febd69] hover:shadow-xl transition-all duration-300 h-full flex flex-col rounded-lg cursor-pointer">
      <div className="relative bg-white overflow-hidden p-4 aspect-square">
        {product.badge && (
          <div className="absolute top-2 left-2 z-10">
            <Badge
              className={`
              ${
                product.badge === "Bestseller"
                  ? "bg-[#febd69] text-[#232f3e]"
                  : product.badge === "Top Rated"
                    ? "bg-blue-600"
                    : product.badge === "Limited Edition"
                      ? "bg-purple-600"
                      : product.badge === "Organic"
                        ? "bg-green-600"
                        : product.badge === "Handcrafted"
                          ? "bg-rose-600"
                          : product.badge === "Eco-Friendly"
                            ? "bg-emerald-600"
                            : "bg-[#febd69] text-[#232f3e]"
              } 
              font-medium px-2 py-1 text-xs`}
            >
              {product.badge}
            </Badge>
          </div>
        )}
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          width={200}
          height={200}
          className="object-contain p-4 group-hover:scale-105 transition-transform duration-300 mx-auto"
        />
      </div>
      <div className="p-4 flex-grow flex flex-col bg-gradient-to-b from-white to-gray-50">
        <div className="mb-1">
          <div className="flex items-center text-[#febd69] mb-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${i < Math.floor(product.rating) ? "fill-[#febd69]" : "fill-gray-200"}`}
              />
            ))}
            <span className="ml-1 text-xs text-gray-600">({product.reviews})</span>
          </div>
          <h3 className="font-medium text-base text-[#232f3e] group-hover:text-[#c45500] line-clamp-2 min-h-[2.5rem]">
            {product.name}
          </h3>
        </div>
        <div className="mt-auto">
          <div className="text-lg font-bold text-[#b12704]">${product.price.toFixed(2)}</div>
          {product.fastDelivery && (
            <div className="flex items-center text-xs text-[#007600] mt-1 font-medium">
              <Truck className="h-3 w-3 mr-1" />
              Fast Delivery Available
            </div>
          )}
          <div className="text-xs text-gray-500 mt-1">
            {product.stock <= 10 ? (
              <span className="text-[#b12704] font-medium">Only {product.stock} left in stock</span>
            ) : (
              <span>In Stock</span>
            )}
          </div>
        </div>
      </div>
    </Card>
  )

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white py-4 sm:py-6 md:py-8">
      <div className="container mx-auto px-3 sm:px-4">
        {/* Amazon-like Header */}
        <div className="mb-6 bg-gradient-to-r from-[#232f3e] to-[#131921] rounded-xl shadow-md p-4 text-white">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="search"
                placeholder="Search mystical treasures..."
                className="pl-10 border-amber-400 bg-white text-gray-900 focus-visible:ring-amber-500 w-full"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-[220px_1fr] gap-6">
          {/* Sidebar Categories - Amazon Style */}
          <div className="hidden md:block">
            <div className="bg-white rounded-xl shadow-md p-4 border border-gray-200 sticky top-4">
              <h3 className="font-bold text-lg mb-3 text-[#232f3e]">Categories</h3>
              <ul className="space-y-1">
                {categories.map((category) => (
                  <li key={category}>
                    <button
                      onClick={() => setActiveCategory(category)}
                      className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                        activeCategory === category
                          ? "bg-[#febd69] text-[#232f3e] font-medium"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="font-bold text-lg mb-3 text-[#232f3e]">Popular Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {popularTags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className={`cursor-pointer ${
                        activeTag === tag
                          ? "bg-[#febd69] text-[#232f3e] border-[#febd69]"
                          : "bg-amber-50 hover:bg-amber-100"
                      }`}
                      onClick={() => handleTagClick(tag)}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* Mobile Categories Dropdown */}
            <div className="md:hidden w-full">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="w-full justify-between border-[#232f3e] text-[#232f3e]">
                    {activeCategory}
                    <ChevronDown className="h-4 w-4 ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-[200px]">
                  {categories.map((category) => (
                    <DropdownMenuItem
                      key={category}
                      onClick={() => setActiveCategory(category)}
                      className={activeCategory === category ? "bg-[#febd69]" : ""}
                    >
                      {category}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Mobile Tags Dropdown */}
            <div className="md:hidden w-full">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="w-full justify-between border-[#232f3e] text-[#232f3e]">
                    {activeTag || "Popular Tags"}
                    <ChevronDown className="h-4 w-4 ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-[200px]">
                  <DropdownMenuItem onClick={() => setActiveTag("")} className={activeTag === "" ? "bg-[#febd69]" : ""}>
                    All Tags
                  </DropdownMenuItem>
                  {popularTags.map((tag) => (
                    <DropdownMenuItem
                      key={tag}
                      onClick={() => handleTagClick(tag)}
                      className={activeTag === tag ? "bg-[#febd69]" : ""}
                    >
                      {tag}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Category Banner */}
            <div className="relative overflow-hidden rounded-xl">
              <div className="absolute inset-0 bg-[url('/placeholder.svg?height=400&width=1200')] opacity-10 bg-center bg-cover"></div>
              <div className="relative bg-gradient-to-r from-[#232f3e] to-[#37475a] text-white rounded-xl shadow-lg p-4 sm:p-6 md:p-8">
                <div className="max-w-3xl">
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-4">
                    {activeCategory === "All" ? "HCC Mart" : activeCategory}
                    {activeTag && ` - ${activeTag}`}
                  </h2>
                  <p className="text-sm sm:text-base opacity-90">
                    {activeCategory === "All"
                      ? "Discover our complete collection of spiritual and cultural products to enhance your journey. Each item is carefully selected to bring harmony and insight to your life."
                      : activeCategory === "Puja Items"
                        ? "Explore our selection of high-quality puja items for your daily rituals and special ceremonies. Each piece is crafted with devotion and attention to detail."
                        : activeCategory === "Wedding"
                          ? "Find everything you need for traditional wedding ceremonies. Our wedding collection includes essential items for all rituals and celebrations."
                          : activeCategory === "Zodiac Jewelry"
                            ? "Wear your celestial identity with our beautiful zodiac-inspired jewelry collection. Each piece is crafted to honor your astrological essence."
                            : activeCategory === "Paintings"
                              ? "Adorn your space with our collection of spiritual and decorative paintings. Each artwork brings divine energy and aesthetic beauty to your home."
                              : activeCategory === "Books"
                                ? "Expand your knowledge with our curated selection of spiritual and philosophical books. Ancient wisdom for modern seekers."
                                : "Discover our collection of traditional and ceremonial clothing. Quality fabrics and designs for all occasions."}
                  </p>
                </div>
              </div>
            </div>

            {/* Products Grid - 2 columns on mobile with consistent alignment */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <div key={product.id}>
                    <Dialog
                      open={isDialogOpen && selectedProduct?.id === product.id}
                      onOpenChange={(open) => {
                        setIsDialogOpen(open)
                        if (open) setSelectedProduct(product)
                        if (!open) setShowOrderConfirmation(false)
                      }}
                    >
                      <DialogTrigger asChild>
                        <div>
                          <ProductCard product={product} />
                        </div>
                      </DialogTrigger>

                      <DialogContent className="sm:max-w-[600px] md:max-w-[700px] lg:max-w-[800px] p-0 overflow-hidden max-h-[90vh] overflow-y-auto w-[95vw] mx-auto">
                        <button
                          onClick={() => {
                            setIsDialogOpen(false)
                            const closeEvent = new Event("close-dialog")
                            document.dispatchEvent(closeEvent)
                          }}
                          className="absolute right-4 top-4 z-10 rounded-full bg-[#232f3e] text-white p-1.5 hover:bg-[#37475a] transition-colors shadow-md"
                          aria-label="Close dialog"
                        >
                          <X className="h-5 w-5" />
                        </button>

                        {/* Responsive layout - stacked on mobile, side-by-side on larger screens */}
                        <div className="flex flex-col md:flex-row md:min-h-[500px]">
                          {/* Product Image Section */}
                          <div className="relative w-full md:w-1/2 bg-white p-4 flex items-center justify-center">
                            {product.badge && (
                              <div className="absolute top-4 left-4 z-10">
                                <Badge
                                  className={`
              ${
                product.badge === "Bestseller"
                  ? "bg-[#febd69] text-[#232f3e]"
                  : product.badge === "Top Rated"
                    ? "bg-blue-600"
                    : product.badge === "Limited Edition"
                      ? "bg-purple-600"
                      : product.badge === "Organic"
                        ? "bg-green-600"
                        : product.badge === "Handcrafted"
                          ? "bg-rose-600"
                          : product.badge === "Eco-Friendly"
                            ? "bg-emerald-600"
                            : "bg-[#febd69] text-[#232f3e]"
              } 
              font-medium px-2 py-1`}
                                >
                                  {product.badge}
                                </Badge>
                              </div>
                            )}
                            <div className="w-full h-full flex items-center justify-center py-6">
                              <Image
                                src={product.image || "/placeholder.svg"}
                                alt={product.name}
                                width={300}
                                height={300}
                                className="object-contain max-h-[250px] md:max-h-[300px] mx-auto"
                              />
                            </div>
                          </div>

                          {/* Product Details Section */}
                          <div className="w-full md:w-1/2 p-4 sm:p-6 bg-gray-50 overflow-y-auto">
                            <DialogHeader className="mb-2">
                              <DialogTitle className="text-xl sm:text-2xl font-bold text-[#232f3e]">
                                {product.name}
                              </DialogTitle>
                              <div className="flex items-center text-[#febd69] mt-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                      i < Math.floor(product.rating) ? "fill-[#febd69]" : "fill-gray-200"
                                    }`}
                                  />
                                ))}
                                <span className="ml-1 text-sm text-gray-600">
                                  {product.rating} ({product.reviews} reviews)
                                </span>
                              </div>
                              <DialogDescription className="text-sm sm:text-base mt-2">
                                {product.description}
                              </DialogDescription>
                            </DialogHeader>

                            <div className="mt-3 sm:mt-4">
                              <div className="text-xl sm:text-2xl font-bold text-[#b12704]">
                                ${product.price.toFixed(2)}
                              </div>
                              <div className="text-sm mt-1 mb-3 sm:mb-4">
                                {product.stock <= 10 ? (
                                  <span className="text-[#b12704] font-medium">
                                    Only {product.stock} left in stock - order soon
                                  </span>
                                ) : (
                                  <span className="text-[#007600] font-medium flex items-center">
                                    <Check className="h-4 w-4 mr-1" />
                                    In Stock - Ready to ship
                                  </span>
                                )}
                              </div>

                              {/* Amazon-like product features */}
                              <div className="bg-white border border-gray-200 rounded-md p-3 mb-4">
                                <div className="flex items-start gap-2 mb-2">
                                  <Truck className="h-5 w-5 text-[#007600] mt-0.5 flex-shrink-0" />
                                  <div>
                                    <p className="font-medium text-[#007600]">
                                      {product.fastDelivery ? "Fast Delivery Available" : "Standard Delivery"}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                      {product.fastDelivery
                                        ? "Get it by Tomorrow, Order within 6 hrs"
                                        : "Delivery in 3-5 business days"}
                                    </p>
                                  </div>
                                </div>
                                <div className="flex items-start gap-2">
                                  <Shield className="h-5 w-5 text-[#232f3e] mt-0.5 flex-shrink-0" />
                                  <div>
                                    <p className="font-medium text-[#232f3e]">Secure Transaction</p>
                                    <p className="text-xs text-gray-500">
                                      Your payment information is processed securely
                                    </p>
                                  </div>
                                </div>
                              </div>

                              <Tabs defaultValue="buy" className="w-full mb-4">
                                <TabsList className="grid w-full grid-cols-2 mb-2">
                                  <TabsTrigger value="buy" className="text-sm sm:text-base">
                                    Buy Now
                                  </TabsTrigger>
                                  <TabsTrigger value="details" className="text-sm sm:text-base">
                                    Product Details
                                  </TabsTrigger>
                                </TabsList>
                                <TabsContent value="buy" className="pt-3 sm:pt-4">
                                  {!orderSuccess ? (
                                    <div className="space-y-3">
                                      <div className="space-y-1 sm:space-y-2">
                                        <Label htmlFor="name" className="text-sm sm:text-base">
                                          Your Name
                                        </Label>
                                        <Input
                                          id="name"
                                          value={customerInfo.name}
                                          onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                                          placeholder="Enter your full name"
                                          className="text-sm sm:text-base"
                                        />
                                      </div>
                                      <div className="space-y-1 sm:space-y-2">
                                        <Label htmlFor="phone" className="text-sm sm:text-base">
                                          Phone Number
                                        </Label>
                                        <Input
                                          id="phone"
                                          value={customerInfo.phone}
                                          onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                                          placeholder="Enter your phone number"
                                          className="text-sm sm:text-base"
                                        />
                                      </div>
                                      <div className="space-y-1 sm:space-y-2">
                                        <Label htmlFor="address" className="text-sm sm:text-base">
                                          Shipping Address
                                        </Label>
                                        <Textarea
                                          id="address"
                                          value={customerInfo.address}
                                          onChange={(e) =>
                                            setCustomerInfo({ ...customerInfo, address: e.target.value })
                                          }
                                          placeholder="Enter your complete shipping address"
                                          rows={3}
                                          className="text-sm sm:text-base"
                                        />
                                      </div>

                                      <div className="flex flex-col gap-2 pt-2">
                                        <Button
                                          className="bg-[#febd69] hover:bg-[#f3a847] text-[#232f3e] font-bold gap-2 w-full py-5 sm:py-6 text-sm sm:text-base"
                                          onClick={() => {
                                            setSelectedProduct(product)
                                            handleWhatsAppOrder()
                                          }}
                                        >
                                          <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="#232f3e"
                                            className="mr-1"
                                          >
                                            <path d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.964-.944 1.162-.175.195-.349.21-.646.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.523.146-.181.194-.301.297-.496.1-.21.049-.39-.025-.54-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.195 2.105 3.195 5.1 4.485.714.3 1.27.48 1.704.629.714.227 1.365.195 1.88.121.574-.091 1.767-.721 2.016-1.426.255-.705.255-1.29.18-1.425-.074-.135-.27-.21-.57-.345z" />
                                          </svg>
                                          Buy Now with WhatsApp
                                        </Button>

                                        <Button
                                          variant="outline"
                                          className="w-full border-[#232f3e] text-[#232f3e] hover:bg-[#232f3e] hover:text-white gap-2 text-sm sm:text-base"
                                        >
                                          <Heart className="w-4 h-4" />
                                          Add to Wishlist
                                        </Button>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                                      <h4 className="text-green-800 font-medium text-lg">
                                        Order Submitted Successfully!
                                      </h4>
                                      <p className="text-green-700 mt-1">Your WhatsApp order has been initiated.</p>
                                      <Button variant="outline" className="mt-3" onClick={resetForm}>
                                        Place Another Order
                                      </Button>
                                    </div>
                                  )}
                                </TabsContent>
                                <TabsContent value="details" className="pt-3 sm:pt-4">
                                  <div className="space-y-3 sm:space-y-4">
                                    <div>
                                      <h4 className="font-medium text-[#232f3e] text-sm sm:text-base">
                                        Product Details
                                      </h4>
                                      <ul className="mt-2 space-y-1 sm:space-y-2 text-xs sm:text-sm">
                                        <li className="flex">
                                          <span className="font-medium w-20 sm:w-24 text-gray-500">Category:</span>
                                          <span>{product.category}</span>
                                        </li>
                                        <li className="flex">
                                          <span className="font-medium w-20 sm:w-24 text-gray-500">Rating:</span>
                                          <span>{product.rating} out of 5 stars</span>
                                        </li>
                                        <li className="flex">
                                          <span className="font-medium w-20 sm:w-24 text-gray-500">Reviews:</span>
                                          <span>{product.reviews} customer reviews</span>
                                        </li>
                                        <li className="flex">
                                          <span className="font-medium w-20 sm:w-24 text-gray-500">Availability:</span>
                                          <span>
                                            {product.stock > 0
                                              ? `In stock (${product.stock} available)`
                                              : "Out of stock"}
                                          </span>
                                        </li>
                                      </ul>
                                    </div>
                                    <div>
                                      <h4 className="font-medium text-[#232f3e] text-sm sm:text-base">Description</h4>
                                      <p className="mt-1 sm:mt-2 text-xs sm:text-sm">{product.description}</p>
                                    </div>
                                  </div>
                                </TabsContent>
                              </Tabs>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <div className="text-[#232f3e] text-xl font-medium">No products found</div>
                  <p className="text-gray-700 mt-2">Try adjusting your search or category filter</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Order Confirmation Dialog */}
      <Dialog open={showOrderConfirmation} onOpenChange={setShowOrderConfirmation}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-xl">Order Confirmation</DialogTitle>
          </DialogHeader>
          <div className="p-6">
            <Alert className="bg-green-50 border-green-200">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              <AlertTitle className="text-green-800 font-medium text-lg">Order Placed Successfully!</AlertTitle>
              <AlertDescription className="text-green-700">
                <p className="mt-2">
                  Thank you for your order of <span className="font-medium">{selectedProduct?.name}</span>. Your
                  WhatsApp message has been initiated.
                </p>
                <p className="mt-2">
                  Our team will contact you shortly to confirm your order details and arrange delivery.
                </p>
                <div className="mt-4 p-3 bg-white rounded-md border border-green-100">
                  <h4 className="font-medium text-[#232f3e] mb-2">Order Summary:</h4>
                  <ul className="space-y-1 text-sm">
                    <li className="flex justify-between">
                      <span>Product:</span>
                      <span className="font-medium">{selectedProduct?.name}</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Price:</span>
                      <span className="font-medium">${selectedProduct?.price?.toFixed(2)}</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Customer:</span>
                      <span className="font-medium">{customerInfo.name}</span>
                    </li>
                    <li className="flex justify-between items-center pt-2 border-t border-gray-100 mt-2">
                      <span className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1 text-[#232f3e]" />
                        Estimated Delivery:
                      </span>
                      <span className="font-medium text-[#007600]">
                        {getEstimatedDelivery(selectedProduct?.fastDelivery ?? false)}
                      </span>
                    </li>
                    <li className="flex justify-between items-center pt-1">
                      <span className="flex items-center">
                        <Clock className="h-4 w-4 mr-1 text-[#232f3e]" />
                        Order Reference:
                      </span>
                      <span className="font-medium">HCC-{Math.floor(100000 + Math.random() * 900000)}</span>
                    </li>
                  </ul>
                </div>
              </AlertDescription>
            </Alert>
          </div>
          <DialogFooter className="sm:justify-center">
            <Button
              variant="outline"
              onClick={() => {
                setShowOrderConfirmation(false)
                setIsDialogOpen(false)
              }}
              className="w-full sm:w-auto"
            >
              Continue Shopping
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
