export function BookingNotice() {
  return (
    <div className="bg-green-600 text-white p-4 rounded-lg mb-6 shadow-md">
      <div className="flex items-start gap-2">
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
          className="lucide lucide-message-circle mt-0.5 flex-shrink-0"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
        <p className="text-sm font-bold">
          Complete the form below to book this venue. When you click "Book via WhatsApp", your booking details will be
          sent directly to our team through WhatsApp for quick confirmation.
        </p>
      </div>
    </div>
  )
}
