"use client";

import React, { useState } from "react";

type Event = {
  id: number;
  title: string;
  date: string;
  location: string;
};

const EVENTS: Event[] = [
  { id: 1, title: "React Conference 2025", date: "2025-06-15", location: "San Francisco, CA" },
  { id: 2, title: "Next.js Workshop", date: "2025-07-10", location: "New York, NY" },
  { id: 3, title: "Design Systems Summit", date: "2025-08-05", location: "Austin, TX" },
];

export default function EventBooking() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError("Please enter both your name and email.");
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setConfirmed(true);
    setError("");
  };

  const resetForm = () => {
    setSelectedEvent(null);
    setName("");
    setEmail("");
    setConfirmed(false);
    setError("");
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Upcoming Events</h1>
      <div className="grid gap-6">
        {EVENTS.map((event) => (
          <div key={event.id} className="border p-4 rounded-xl shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div>
              <h2 className="text-xl font-semibold">{event.title}</h2>
              <p className="text-sm text-gray-600">{event.date} • {event.location}</p>
            </div>
            <button
              onClick={() => setSelectedEvent(event)}
              className="mt-4 sm:mt-0 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Book Now
            </button>
          </div>
        ))}
      </div>

      {selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg max-w-md w-full relative">
            <button
              onClick={resetForm}
              className="absolute top-2 right-2 text-gray-500 hover:text-black"
            >
              ✕
            </button>

            {!confirmed ? (
              <>
                <h2 className="text-2xl font-bold mb-4">Book: {selectedEvent.title}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium">Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2 border rounded mt-1"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 border rounded mt-1"
                    />
                  </div>
                  {error && <p className="text-red-500 text-sm">{error}</p>}
                  <button
                    type="submit"
                    className="w-full bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    Confirm Booking
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center">
                <h2 className="text-2xl font-bold text-green-600 mb-4">Booking Confirmed!</h2>
                <p className="text-gray-700 mb-4">
                  You’re all set for <strong>{selectedEvent.title}</strong> on{" "}
                  <strong>{selectedEvent.date}</strong> at{" "}
                  <strong>{selectedEvent.location}</strong>.
                </p>
                <button
                  onClick={resetForm}
                  className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
