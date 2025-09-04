import { NextResponse } from "next/server";

function mapWeatherCode(code: number): "sunny" | "cloudy" | "rainy" | "snowy" {
  if (code === 0) return "sunny";
  if ([1, 2, 3].includes(code)) return "cloudy";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "rainy";
  if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) return "snowy";
  return "cloudy";
}

export async function GET() {
  try {
    const latitude = 57.06;
    const longitude = -12.15;

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    const res = await fetch(url);

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch weather" },
        { status: 500 }
      );
    }

    const data = await res.json();
    const current = data.current_weather;

    const weather = mapWeatherCode(current.weathercode);
    const temperature = Math.round(current.temperature);

    return NextResponse.json({ weather, temperature });
  } catch (err) {
    console.error("Weather API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
