// src/app/hotel-operations/page.js
import React from "react";
import DayInTheLife from "../restaurant-operations/DayInTheLife";

const timeline = [
  {
    time: "7:00 AM",
    role: "Housekeeping Lead",
    prompt: "Room 118 is clean now, update its status",
    action: "Room status API → updated → confirmation",
    impact: "The front desk sees the room is ready, without a call.",
    icon: "🧹",
  },
  {
    time: "9:30 AM",
    role: "Front Desk",
    prompt: "Which guests are arriving today?",
    action: "Arrivals API → table of today's bookings",
    impact: "The arrivals list from one question, not a report.",
    icon: "🛎️",
  },
  {
    time: "12:00 PM",
    role: "Guest (via widget)",
    prompt: "Are there rooms free from Friday to Sunday?",
    action: "Availability API → rooms → booking form → confirm",
    impact: "The guest checks every detail before the booking is made.",
    icon: "🛏️",
  },
  {
    time: "3:00 PM",
    role: "Reservations",
    prompt: "The guest wants to stay until Sunday, change the booking",
    action: "Finds the booking → shows the new date → confirm → booking API",
    impact: "Nothing changes until the user confirms it.",
    icon: "📅",
  },
  {
    time: "6:00 PM",
    role: "Front Desk",
    prompt: "Put 45 for the minibar on the bill of room 204",
    action: "Form with room and amount → confirm → billing API",
    impact: "The charge is checked before it reaches the bill.",
    icon: "🧾",
  },
  {
    time: "9:00 PM",
    role: "Guest (via widget)",
    prompt: "We need two extra pillows in room 311",
    action: "Service request API → passed on to the team",
    impact: "The request is in your system, with the room on it.",
    icon: "🛌",
  },
];

export default function HotelOperationsPage() {
  return (
    <DayInTheLife
      badge="🏨 Hotel Operations"
      who="Hotel AI Agent."
      ctaTitle="See Your Hotel's Tuesday"
      ctaText="Book a demo and we'll show you the exact flows for your hotel software, using your own APIs."
      timeline={timeline}
    />
  );
}
