import Link from "next/link"
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer>
      {/* Upper section with three columns */}
      <div className="bg-gray-900 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Contact Details */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <Mail className="h-5 w-5 mr-3 mt-0.5 text-[#FB541C]" />
                  <a href="mailto:contact@company.com" className="hover:text-[#FB541C] transition-colors">
                    contact@company.com
                  </a>
                </li>
                <li className="flex items-start">
                  <Phone className="h-5 w-5 mr-3 mt-0.5 text-[#FB541C]" />
                  <a href="tel:+18045647610" className="hover:text-[#FB541C] transition-colors">
                    +1 (804) 564-7610
                  </a>
                </li>
                <li className="flex items-start">
                  <Phone className="h-5 w-5 mr-3 mt-0.5 text-[#FB541C]" />
                  <a href="tel:+18045647610" className="hover:text-[#FB541C] transition-colors">
                    +977 9876543210
                  </a>
                </li>
                <li className="flex items-start">
                  <Phone className="h-5 w-5 mr-3 mt-0.5 text-[#FB541C]" />
                  <a href="tel:+18045647610" className="hover:text-[#FB541C] transition-colors">
                    +91 9876543210
                  </a>
                </li>
              </ul>
            </div>

            {/* Address */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Our Location</h3>
              <div className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 mt-0.5 text-[#FB541C]" />
                <address className="not-italic">
                  123 Business Street
                  <br />
                  Suite 100
                  <br />
                  New York, NY 10001
                  <br />
                  United States
                </address>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="hover:text-[#FB541C] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/AboutUs" className="hover:text-[#FB541C] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/appointment" className="hover:text-[#FB541C] transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#FB541C] transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/TermsAndConditions" className="hover:text-[#FB541C] transition-colors">
                    Terms and Conditions
                  </Link>
                </li>
                <li>
                  <Link href="/PrivacyPolicy" className="hover:text-[#FB541C] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/Career" className="hover:text-[#FB541C] transition-colors">
                    Career
                  </Link>
                </li>
              </ul>
            </div>

            {/* Social Media & Embedded Facebook Post */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FB541C] transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={24} />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FB541C] transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={24} />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FB541C] transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter size={24} />
                </a>
              </div>

              {/* Embedded Facebook Post */}
              <div className="mt-6 flex overflow-hidden">
                <iframe 
                  src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2FRajendrakhanalguru%2Fposts%2Fpfbid02VYwFc9eNWaVsRawnifKb27bMvrYR5jBwWsC7gdMndacGgBCiYKtqfaGHqgi8PMuPl&show_text=true&width=100%" 
                  width="75%" 
                  height="100" 
                  className="rounded-lg shadow-lg"
                  style={{ maxWidth: "100%", border: "none" }} 
                  scrolling="no" 
                  frameBorder="0" 
                  allowFullScreen={true} 
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share">
                </iframe>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lower section with theme color background */}
      <div className="bg-[#FB541C] py-4 text-white text-center">
        <div className="container mx-auto px-4">
          <p>&copy; {new Date().getFullYear()} Company Name. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
