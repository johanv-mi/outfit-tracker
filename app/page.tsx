"use client";

import { useState } from "react";
import SessionsList from "./components/SessionsList";
import TrainingForm from "./components/TrainingForm";
import WeatherBox from "./components/WeatherBox";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"form" | "sessions">("form");

  return (
    <div className="min-h-screen bg-sky-300 border-t-8 border-black">
      <div className="bg-rose-300 border-b-8 border-black">
        <div className="container mx-auto px-6 py-8 text-center">
          <h1 className="text-5xl font-extrabold uppercase text-black mb-2">
            Gear Tracker
          </h1>
          <p className="text-black font-mono">
            Track what you wear for different weather conditions
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="flex justify-center mb-8">
          <div className="flex border-4 border-black">
            <button
              onClick={() => setActiveTab("form")}
              data-cy="log-session"
              className={`px-8 py-4 font-bold uppercase border-r-4 border-black transition-colors duration-200 ${
                activeTab === "form"
                  ? "bg-black text-white"
                  : "bg-white text-black hover:bg-moss-200"
              }`}
            >
              Log Session
            </button>
            <button
              data-cy="view-sessions"
              onClick={() => setActiveTab("sessions")}
              className={`px-8 py-4 font-bold uppercase transition-colors duration-200 ${
                activeTab === "sessions"
                  ? "bg-black text-white"
                  : "bg-white text-black hover:bg-moss-200"
              }`}
            >
              View Sessions
            </button>
          </div>
        </div>

        <div>
          <div className="mt-10 flex justify-center">
            <WeatherBox />
          </div>
          {activeTab === "form" && <TrainingForm />}
          {activeTab === "sessions" && <SessionsList />}
        </div>
      </div>

      <div className="bg-yellow-700 border-t-8 border-black mt-16">
        <div className="container mx-auto px-6 py-8 text-center font-mono text-black">
          <p>Keep track of your gear combinations to find what works best!</p>
        </div>
      </div>
    </div>
  );
}
