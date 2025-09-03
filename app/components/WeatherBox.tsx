"use client";

import { useEffect, useState } from "react";

interface Weather {
  weather: string;
  temperature: number;
}

export default function WeatherBox() {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWeather() {
      try {
        const res = await fetch("/api/weather");
        if (res.ok) {
          const data = await res.json();
          setWeather(data);
        }
      } catch (err) {
        console.error("Failed to load weather", err);
      } finally {
        setLoading(false);
      }
    }
    fetchWeather();
  }, []);

  if (loading)
    return <div className="p-3 border bg-gray-100">Loading weather…</div>;

  if (!weather)
    return <div className="p-3 border bg-red-100">Weather unavailable</div>;

  return (
    <div className="p-3 border-4 border-black bg-yellow-100 font-mono mb-4">
      <p>
        <strong>Current Weather:</strong> {weather.weather} –{" "}
        {weather.temperature}°C
      </p>
    </div>
  );
}
