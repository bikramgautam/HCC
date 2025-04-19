"use client"

import type React from "react"

import { useState, useMemo } from "react"

export default function CareersPage() {
  const [selectedJob, setSelectedJob] = useState("")
  const [activeFilter, setActiveFilter] = useState<string | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [modalContent, setModalContent] = useState<{
    title: string
    description: string
    details: string[]
  } | null>(null)

  const phoneNumber = "18045647610" // Without the + for the URL

  const jobTypeInfo = {
    "Full-time": {
      title: "Full-time Priest Position",
      description:
        "Our full-time priest positions involve comprehensive responsibilities serving our community's spiritual needs.",
      details: [
        "40+ hours per week commitment",
        "Regular schedule including weekends and evenings",
        "Comprehensive benefits package including health insurance and retirement plan",
        "Paid time off and festival holidays",
        "Housing allowance may be provided for qualified candidates",
        "Opportunity for long-term career growth and development",
      ],
    },
    "Part-time": {
      title: "Part-time Priest Position",
      description: "Our part-time priest positions offer flexibility while serving the community's spiritual needs.",
      details: [
        "15-25 hours per week commitment",
        "Flexible scheduling options",
        "Perfect for priests who maintain other responsibilities",
        "Opportunity to perform specialized ceremonies",
        "Pro-rated benefits based on hours worked",
        "Potential for growth into full-time roles",
      ],
    },
  }

  const locationInfo = {
    "On-site": {
      title: "On-site Position",
      description: "On-site positions require regular presence at our Hindu Cultural Center.",
      details: [
        "Regular presence at our temple and cultural center",
        "Access to all temple facilities and resources",
        "Direct interaction with devotees and community members",
        "Participation in daily temple activities and rituals",
        "Collaboration with other priests and staff members",
        "Immersion in our vibrant community environment",
      ],
    },
    "On-site/Remote": {
      title: "Hybrid Position",
      description: "Our hybrid positions combine on-site presence with remote work flexibility.",
      details: [
        "Combination of on-site and remote work",
        "On-site for major ceremonies and festivals",
        "Remote consultations and preparations",
        "Digital classes and community engagement",
        "Flexible scheduling based on ceremony needs",
        "Ideal for priests who can serve multiple communities",
      ],
    },
  }

  const jobs = [
    {
      id: "head-priest",
      title: "Head Priest (Pujari)",
      type: "Full-time",
      location: "On-site",
      description:
        "We are seeking an experienced Head Priest to lead religious ceremonies, rituals, and spiritual activities at our Hindu Cultural Center. The ideal candidate will have deep knowledge of Hindu scriptures, rituals, and traditions.",
      responsibilities: [
        "Perform daily pujas, aartis, and other religious ceremonies",
        "Conduct special rituals for festivals such as Diwali, Holi, Navratri, etc.",
        "Officiate life cycle ceremonies including weddings, naming ceremonies, and funeral rites",
        "Provide spiritual guidance and counseling to community members",
        "Train and supervise assistant priests and volunteers",
        "Ensure proper maintenance of the temple sanctum and ritual items",
      ],
      requirements: [
        "Minimum 5+ years of experience as a Hindu priest",
        "Thorough knowledge of Vedic rituals, mantras, and Hindu scriptures",
        "Proficiency in Sanskrit and at least one regional Indian language",
        "Ability to explain the significance of rituals to diverse audiences",
        "Strong interpersonal skills and cultural sensitivity",
        "Willingness to adapt to the needs of a multicultural community",
      ],
    },
    {
      id: "assistant-priest",
      title: "Assistant Priest",
      type: "Full-time",
      location: "On-site",
      description:
        "We are looking for a dedicated Assistant Priest to support our Head Priest in conducting various Hindu rituals and ceremonies. This role is ideal for someone with knowledge of Hindu traditions who wishes to grow in their priestly service.",
      responsibilities: [
        "Assist the Head Priest in daily pujas and religious ceremonies",
        "Perform abhishekams and archanas for devotees",
        "Help prepare for major festivals and special events",
        "Maintain the cleanliness and sanctity of the temple area",
        "Assist with preparation of prasadam and ritual items",
        "Engage with community members and explain basic rituals",
      ],
      requirements: [
        "2+ years of experience in Hindu priestly duties",
        "Knowledge of common Hindu rituals and ceremonies",
        "Ability to recite common mantras and slokas",
        "Basic understanding of Sanskrit and Hindu scriptures",
        "Good communication skills in English and preferably Hindi or a regional Indian language",
        "Respectful attitude and willingness to learn",
      ],
    },
    {
      id: "ritual-specialist",
      title: "Vedic Ritual Specialist",
      type: "Part-time",
      location: "On-site/Remote",
      description:
        "We are seeking a knowledgeable Vedic Ritual Specialist to conduct specialized Vedic ceremonies and yagnas. This position requires deep expertise in specific Vedic traditions and can be part-time or on a contractual basis for specific ceremonies.",
      responsibilities: [
        "Conduct specialized Vedic rituals such as homas, yagnas, and specific ceremonial pujas",
        "Perform astrological consultations and recommend appropriate remedial rituals",
        "Guide families through complex traditional ceremonies",
        "Provide expertise for rare or specialized religious observances",
        "Offer classes on Vedic traditions, mantras, and their significance",
        "Document and preserve traditional ritual knowledge",
      ],
      requirements: [
        "Specialized training in Vedic rituals and ceremonies",
        "Deep knowledge of at least one Vedic tradition (Rigveda, Yajurveda, Samaveda, or Atharvaveda)",
        "Experience conducting complex rituals such as homas and yagnas",
        "Understanding of Hindu astrology (Jyotish) preferred",
        "Excellent knowledge of Sanskrit and ritual procedures",
        "Ability to explain complex traditions to diverse audiences",
      ],
    },
  ]

  const filteredJobs = useMemo(() => {
    if (!activeFilter) return jobs
    return jobs.filter((job) => job.type === activeFilter)
  }, [activeFilter, jobs])

  const handleApplyWhatsApp = (jobTitle: string) => {
    const message = `I'm interested in applying for the ${jobTitle} position at Hindu Cultural Center`
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank")
  }

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const name = formData.get("name")
    const email = formData.get("email")
    const phone = formData.get("phone")
    const position = formData.get("position")
    const experience = formData.get("experience")
    const languages = formData.get("languages")

    const message = `Priest Service Application for ${position}:\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nLanguages: ${languages}\nExperience: ${experience}`
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank")
  }

  const handleFilterClick = (filter: string) => {
    setActiveFilter(activeFilter === filter ? null : filter)
  }

  const openJobTypeModal = (type: string, e: React.MouseEvent) => {
    e.stopPropagation() // Prevent triggering the filter
    if (type in jobTypeInfo) {
      setModalContent(jobTypeInfo[type as keyof typeof jobTypeInfo])
      setShowModal(true)
    }
  }

  const openLocationModal = (location: string, e: React.MouseEvent) => {
    e.stopPropagation() // Prevent triggering any other action
    if (location in locationInfo) {
      setModalContent(locationInfo[location as keyof typeof locationInfo])
      setShowModal(true)
    }
  }

  const closeModal = () => {
    setShowModal(false)
    setTimeout(() => setModalContent(null), 300) // Clear content after animation
  }

  return (
    <div className="min-h-screen bg-[#FF9933] text-gray-900 p-3 sm:p-4 md:p-6 lg:p-8 xl:p-12">
      <div className="w-full max-w-xs sm:max-w-sm md:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto bg-white/90 rounded-lg shadow-lg p-4 sm:p-5 md:p-6 lg:p-8 xl:p-10">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-4 sm:mb-6 text-[#FF9933] tracking-tight">
          Priest Services
        </h1>

        <div className="space-y-4 sm:space-y-5 md:space-y-6 text-xs sm:text-sm md:text-base leading-relaxed">
          <section>
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2 sm:mb-3 text-[#FF9933]">
              Join Our Spiritual Team
            </h2>
            <p className="mb-2 sm:mb-3">
              The Hindu Cultural Center is seeking dedicated and knowledgeable priests to serve our growing community.
              Our priests play a vital role in preserving and sharing Hindu traditions, conducting meaningful
              ceremonies, and providing spiritual guidance to our members.
            </p>
            <p className="mb-2 sm:mb-3">
              We value priests who can both honor traditional practices and connect with our diverse community. If you
              are committed to serving the spiritual needs of devotees and have expertise in Hindu rituals and
              ceremonies, we invite you to apply for one of our priest service positions.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2 sm:mb-3 text-[#FF9933]">
              Current Openings
            </h2>

            <div className="flex flex-wrap gap-2 mb-4">
              <button
                onClick={() => setActiveFilter(null)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  activeFilter === null ? "bg-[#FF9933] text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                All Positions
              </button>
              <button
                onClick={() => handleFilterClick("Full-time")}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  activeFilter === "Full-time"
                    ? "bg-[#FF9933] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Full-time
              </button>
              <button
                onClick={() => handleFilterClick("Part-time")}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  activeFilter === "Part-time"
                    ? "bg-[#FF9933] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Part-time
              </button>
            </div>

            {filteredJobs.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No positions found matching your filter.</p>
                <button
                  onClick={() => setActiveFilter(null)}
                  className="text-[#FF9933] font-medium mt-2 hover:underline"
                >
                  View all positions
                </button>
              </div>
            ) : (
              <div className="space-y-6 md:space-y-8">
                {filteredJobs.map((job) => (
                  <div key={job.id} className="border border-gray-200 rounded-lg p-4 sm:p-5 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <h3 className="text-base sm:text-lg font-semibold text-[#FF9933]">{job.title}</h3>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={(e) => openJobTypeModal(job.type, e)}
                          className={`inline-block px-2 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                            activeFilter === job.type
                              ? "bg-[#FF9933] text-white"
                              : "bg-[#FFF1E0] text-[#FF9933] hover:bg-[#FFE0C0]"
                          }`}
                        >
                          {job.type}
                        </button>
                        <button
                          onClick={(e) => openLocationModal(job.location, e)}
                          className="inline-block bg-[#FFF1E0] text-[#FF9933] hover:bg-[#FFE0C0] px-2 py-1 rounded text-xs font-medium transition-colors cursor-pointer"
                        >
                          {job.location}
                        </button>
                      </div>
                    </div>

                    <p className="mb-3">{job.description}</p>

                    <div className="mb-3">
                      <h4 className="font-medium mb-1">Responsibilities:</h4>
                      <ul className="list-disc pl-5 space-y-1">
                        {job.responsibilities.map((item, index) => (
                          <li key={index} className="pl-1">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-medium mb-1">Requirements:</h4>
                      <ul className="list-disc pl-5 space-y-1">
                        {job.requirements.map((item, index) => (
                          <li key={index} className="pl-1">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      onClick={() => handleApplyWhatsApp(job.title)}
                      className="w-full sm:w-auto px-4 py-2 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-md font-medium flex items-center justify-center gap-2 transition-colors"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      Apply via WhatsApp
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section>
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2 sm:mb-3 text-[#FF9933]">
              Priest Application Form
            </h2>
            <p className="mb-4">
              Please fill out the form below to apply for a priest position. You can also contact us directly via
              WhatsApp at +1 804 564 7610.
            </p>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF9933]"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF9933]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF9933]"
                  />
                </div>
                <div>
                  <label htmlFor="position" className="block text-sm font-medium mb-1">
                    Position Applying For
                  </label>
                  <select
                    id="position"
                    name="position"
                    required
                    value={selectedJob}
                    onChange={(e) => setSelectedJob(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF9933]"
                  >
                    <option value="">Select a position</option>
                    {jobs.map((job) => (
                      <option key={job.id} value={job.title}>
                        {job.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="languages" className="block text-sm font-medium mb-1">
                  Languages
                </label>
                <input
                  type="text"
                  id="languages"
                  name="languages"
                  placeholder="Sanskrit, Hindi, Tamil, English, etc."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF9933]"
                />
              </div>

              <div>
                <label htmlFor="experience" className="block text-sm font-medium mb-1">
                  Religious Training & Experience
                </label>
                <textarea
                  id="experience"
                  name="experience"
                  rows={4}
                  placeholder="Please describe your training, qualifications, and experience as a priest. Include information about the types of ceremonies you can perform and any specialized knowledge."
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF9933]"
                ></textarea>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="consent"
                  name="consent"
                  required
                  className="h-4 w-4 text-[#FF9933] focus:ring-[#FF9933] border-gray-300 rounded"
                />
                <label htmlFor="consent" className="ml-2 block text-sm">
                  I consent to being contacted via WhatsApp regarding my application
                </label>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-2 bg-[#FF9933] hover:bg-[#E88A2E] text-white rounded-md font-medium transition-colors"
              >
                Submit Application
              </button>
            </form>
          </section>

          <div className="text-center text-xs sm:text-sm mt-6 sm:mt-8 pt-3 sm:pt-4 border-t border-gray-300">
            <p>
              Hindu Cultural Center values diversity and respects various Hindu traditions and sampradayas. We welcome
              priests from all authentic Hindu lineages.
            </p>
          </div>
        </div>
      </div>

      {/* Modal for job type and location details */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-gray-200">
              <h3 className="text-xl font-semibold text-[#FF9933]">{modalContent?.title}</h3>
            </div>
            <div className="p-5">
              <p className="mb-4">{modalContent?.description}</p>
              <h4 className="font-medium mb-2">Details:</h4>
              <ul className="list-disc pl-5 space-y-1 mb-4">
                {modalContent?.details.map((detail, index) => (
                  <li key={index} className="pl-1">
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 border-t border-gray-200 flex justify-end">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-[#FF9933] hover:bg-[#E88A2E] text-white rounded-md font-medium transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
