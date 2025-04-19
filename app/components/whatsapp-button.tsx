"use client"

import { Button } from "@/components/ui/button"

interface WhatsAppButtonProps {
  onClick: () => void
  fullWidth?: boolean
  large?: boolean
  className?: string
}

export function WhatsAppButton({ onClick, fullWidth = false, large = false, className = "" }: WhatsAppButtonProps) {
  return (
    <Button
      className={`bg-green-600 hover:bg-green-700 text-white font-bold flex items-center justify-center gap-2 ${
        fullWidth ? "w-full" : ""
      } ${large ? "py-3 text-lg" : ""} ${className}`}
      onClick={onClick}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={large ? "24" : "20"}
        height={large ? "24" : "20"}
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
  )
}
