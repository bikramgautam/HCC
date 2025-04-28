"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"





// Declare global types for TypeScript
declare global {
  interface Window {
    google: {
      translate: {
        TranslateElement: new (args1: object, args2: string) => void
      }
    }
    googleTranslateElementInit: () => void
    googleTranslate: {
      TranslateElement: {
        reset: () => void
      }
    }
  }
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [language, setLanguage] = useState("en")
  const [isScrolled, setIsScrolled] = useState(false)
  const [isTranslateReady, setIsTranslateReady] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      // setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    // return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Google Translate API Setup
  useEffect(() => {
    const script = document.createElement("script")
    // script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
    script.async = true
    document.body.appendChild(script)

    window.googleTranslateElementInit = () => {
      if (window.google?.translate) {
        new window.google.translate.TranslateElement(
          { pageLanguage: "en" },
          "google_translate_element"
        )

        // Delay just a bit to ensure the DOM elements are fully available
        // setTimeout(() => setIsTranslateReady(true), 500)
      }
    }
  }, [])


  // Change Language Function
  const changeLanguage = (lang: string) => {
    setLanguage(lang)

    // Wait until the Google Translate widget is ready
    // if (!isTranslateReady) return

    const selectField = document.querySelector<HTMLSelectElement>(".goog-te-combo")
    if (selectField) {
      // selectField.value = lang
      // selectField.dispatchEvent(new Event("change"))
    }
  }


  return (
    <header
      className={`sticky top-0 z-50 bg-[#ed3f05] shadow-lg transition-all duration-300 ${isScrolled ? "py-2" : "py-3"}`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Text Logo */}
          <Link href="/" className="group">
            <div className="transform transition-transform duration-300 group-hover:scale-105">
              <div className="flex flex-col">
                <h1 className="text-white font-bold text-xl md:text-2xl tracking-wider leading-tight">
                  <span className="text-yellow-200">H</span>indu
                  <span className="text-yellow-200 ml-1">C</span>ultural
                  <span className="text-yellow-200 ml-1">C</span>enter
                </h1>
                <span className="text-white text-xs tracking-widest opacity-80 hidden sm:block">
                  Your astrology partner worldwide.....
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:block flex-grow mx-4">
            <ul className="flex justify-center space-x-1">
              {[
                { href: "/", label: "Home" },
                { href: "/AboutUs", label: "About Us" },
                { href: "/appointment", label: "Services" },
                { href: "/matrimony", label: "Matrimony" },
                { href: "/contact", label: "Contact" },
                { href: "/NewsAndBlogs", label: "News & Blogs" },
                { href: "/event", label: "Event Booking" },
                { href: "/products", label: "HCC Mart" },
                { href: "/ServiceNepal", label: "For Nepal" }
              ].map((item) => (
                <li key={item.href}>
                    <Link
                    href={item.href}
                    className={`block py-2 px-3 text-white font-medium transition-all duration-300 
              hover:bg-white hover:text-[#C04500] rounded-md
              relative group overflow-hidden ${item.href === "/ServiceNepal" ? "bg-[#2563EB] px-4 py-3" : ""  
                      }`}
                    >
                    <span className="relative z-10">{item.label}</span>
                    <span className="absolute bottom-0 left-0 w-full h-0 bg-white transition-all duration-300 group-hover:h-full -z-0"></span>
                    </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center space-x-4 ml-auto">
            {/* Language Toggle Buttons with flags */}
            {/*
            <div className="flex items-center space-x-2 bg-[#ffffff20] backdrop-blur-sm px-2 py-1 rounded-full">
              <p className="text-white text-sm font-medium hidden sm:block">Language:</p>
              <button
                className={`transition-all duration-300 ${language === "en" ? "ring-2 ring-white" : "opacity-70 hover:opacity-100"} rounded-full overflow-hidden`}
                onClick={() => changeLanguage("en")}
                aria-label="Switch to English"
              >
                <div className="w-6 h-4 relative">
                  <Image src="/us-flag.png" alt="English" fill className="object-cover rounded-sm" />
                </div>
              </button>

              <button
                className={`transition-all duration-300 ${language === "ne" ? "ring-2 ring-white" : "opacity-70 hover:opacity-100"} rounded-full overflow-hidden`}
                onClick={() => changeLanguage("ne")}
                aria-label="Switch to Nepali"
              >
                <div className="w-6 h-4 relative">
                  <Image src="/nepal-flag.png" alt="Nepali" fill className="object-cover rounded-sm" />
                </div>
              </button>
            </div> */}

            {/* Mobile Menu Button with animation */}
            <button
              className="md:hidden text-white hover:text-gray-200 transition-colors bg-[#ffffff20] p-2 rounded-full"
              onClick={toggleMenu}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 animate-fade-in">
            <ul className="flex flex-col space-y-2">
                {[
                { href: "/", label: "Home" },
                { href: "/AboutUs", label: "About Us" },
                { href: "/appointment", label: "Services" },
                { href: "/matrimony", label: "Matrimony" },
                { href: "/contact", label: "Contact" },
                { href: "/NewsAndBlogs", label: "News & Blogs" },
                { href: "/event", label: "Event Booking" },
                { href: "/products", label: "HCC Mart" },
                { href: "/ServiceNepal", label: "For Nepal" }
                ].map((item) => (
                <li key={item.href}>
                  <Link
                  href={item.href}
                  className={`block py-2 px-4 text-white font-medium transition-all duration-300 
                  hover:bg-white hover:text-[#C04500] rounded-md ${
                    item.href === "/ServiceNepal" ? "bg-[#2563EB] px-4 py-3" : ""
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                  >
                  {item.label}
                  </Link>
                </li>
                ))}
            </ul>
          </nav>
        )}
      </div>

      {/* Google Translate Hidden Element */}
      <div id="google_translate_element" style={{ display: "none" }}></div>
    </header>
  )
}
