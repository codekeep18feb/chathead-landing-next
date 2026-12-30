// src/app/restaurant-operations/page.js
import React from "react";
import DayInTheLife from "../restaurant-operations/DayInTheLife";

const timeline = [
  {
    time: "6:00 AM",
    role: "Kitchen Manager",
    prompt: "What's running low today?",
    action: "Inventory API → Auto-UI table → Reorder button",
    impact: "A reorder raised from one message, instead of a stocktaking session.",
    icon: "📦",
  },
  {
    time: "10:00 AM",
    role: "Franchise Owner",
    prompt: "How did Store #4 do yesterday vs last week?",
    action: "Multi-store chain → aggregated data → comparison table",
    impact: "Cross-store comparison without a BI tool or export.",
    icon: "📊",
  },
  {
    time: "12:30 PM",
    role: "Customer (via widget)",
    prompt: "Table for 4 tonight at 8?",
    action: "Availability API → hold → payment → confirmation",
    impact: "Multi-step booking in one screen. No phone call.",
    icon: "🍽️",
  },
  {
    time: "3:00 PM",
    role: "Store Manager",
    prompt: "Approve the cold food refund for order #4421",
    action: "Human-in-the-loop pause → Manager approval → payment API",
    impact: "Example rule: refunds above $50 always wait for a manager's approval.",
    icon: "💸",
  },
  {
    time: "5:00 PM",
    role: "Shift Supervisor",
    prompt: "Swap Sarah's shift tomorrow with Mike",
    action: "HR API → conflict check → form screen → confirm",
    impact: "Shift swap completed without a manager phone call.",
    icon: "👨‍🍳",
  },
  {
    time: "8:00 PM",
    role: "Franchise Owner",
    prompt: "Are we hitting our Friday target?",
    action: "Analytics API → comparison table → daily summary",
    impact: "Live performance without waiting for the next morning's report.",
    icon: "📈",
  },
];

export default function RestaurantOperationsPage() {
  return (
    <DayInTheLife
      badge="🍽️ Restaurant Operations"
      who="Restaurant AI Agent."
      ctaTitle="See Your Restaurant's Tuesday"
      ctaText="Book a demo and we'll show you the exact flows for your restaurant CRM, using your own APIs."
      timeline={timeline}
    />
  );
}
