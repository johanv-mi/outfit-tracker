"use client";

import { useState } from "react";
import SessionsList from "./components/SessionsList";
import TrainingForm from "./components/TrainingForm";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"form" | "sessions">("form");

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-center text-gray-800">
            Gear Tracker
          </h1>
          <p className="text-center text-gray-600 mt-2">
            Track what you wear for different weather conditions
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-md border">
            <button
              onClick={() => setActiveTab("form")}
              className={`px-6 py-3 rounded-md font-medium transition-all duration-200 ${
                activeTab === "form"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-800"
              }`}
            >
              Log Session
            </button>
            <button
              onClick={() => setActiveTab("sessions")}
              className={`px-6 py-3 rounded-md font-medium transition-all duration-200 ${
                activeTab === "sessions"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-800"
              }`}
            >
              View Sessions
            </button>
          </div>
        </div>

        <div className="transition-opacity duration-300">
          {activeTab === "form" && <TrainingForm />}
          {activeTab === "sessions" && <SessionsList />}
        </div>
      </div>

      <div className="bg-white border-t mt-16">
        <div className="container mx-auto px-4 py-6 text-center text-gray-500 text-sm">
          <p>Keep track of your gear combinations to find what works best!</p>
        </div>
      </div>
    </div>
  );
}
