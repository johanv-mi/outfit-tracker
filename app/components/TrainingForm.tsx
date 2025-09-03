import { TrainingSession } from "@/generated/prisma";
import { useCreateSession } from "@/hooks/useTrainginSessions";
import { useEffect, useState } from "react";

type TrainingFormData = Omit<
  TrainingSession,
  "id" | "createdAt" | "updatedAt"
> & { notes?: string };

const TrainingForm: React.FC = () => {
  const createSession = useCreateSession();

  const [formData, setFormData] = useState<TrainingFormData>({
    date: new Date().toISOString().split("T")[0],
    weather: "",
    temperature: 20,
    helmet: "",
    jacket: "",
    jersey: "",
    shorts: "",
    shoes: "",
    gloves: "",
    accessories: "",
    notes: "",
  });

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch("/api/weather");
        if (!res.ok) throw new Error("Weather fetch failed");
        const data = await res.json();

        setFormData((prev) => ({
          ...prev,

          weather: prev.weather || data.weather || "",
          temperature: prev.temperature ?? data.temperature ?? "",
        }));
      } catch (err) {
        console.error("Failed to fetch weather", err);
      }
    };

    fetchWeather();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createSession.mutateAsync({
        ...formData,
        notes:
          formData.notes && formData.notes.trim() !== ""
            ? formData.notes
            : null,
      });

      setFormData({
        date: new Date().toISOString().split("T")[0],
        weather: "",
        temperature: 20,
        helmet: "",
        jacket: "",
        jersey: "",
        shorts: "",
        shoes: "",
        gloves: "",
        accessories: "",
        notes: "",
      });
      alert("Training session saved!");
    } catch (error) {
      if (error instanceof Error) {
        alert(`Failed to save session: ${error.message}`);
      } else {
        alert("Failed to save session");
      }
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl mx-auto p-8 bg-rose-300 border-4 border-black"
    >
      <h2 className="text-4xl font-extrabold mb-8 text-black uppercase tracking-tight border-b-4 border-black pb-2">
        Log Training Session
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block font-bold uppercase mb-2 text-black">
            Date
          </label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full p-3 border-4 border-black bg-white text-black font-mono"
          />
        </div>

        <div>
          <label className="block font-bold uppercase mb-2 text-black">
            Weather
          </label>
          <select
            name="weather"
            value={formData.weather}
            onChange={handleChange}
            required
            className="w-full p-3 border-4 border-black bg-white text-black font-mono"
          >
            <option value="">Select weather</option>
            <option value="sunny">Sunny</option>
            <option value="cloudy">Cloudy</option>
            <option value="rainy">Rainy</option>
            <option value="windy">Windy</option>
            <option value="cold">Cold</option>
          </select>
        </div>

        <div>
          <label className="block font-bold uppercase mb-2 text-black">
            Temperature (°C)
          </label>
          <input
            type="number"
            name="temperature"
            value={formData.temperature}
            onChange={handleChange}
            required
            className="w-full p-3 border-4 border-black bg-white text-black font-mono"
          />
        </div>

        <div>
          <label className="block font-bold uppercase mb-2 text-black">
            Helmet
          </label>
          <input
            type="text"
            name="helmet"
            value={formData.helmet}
            onChange={handleChange}
            placeholder="e.g., Giro Aether"
            className="w-full p-3 border-4 border-black bg-white text-black font-mono placeholder-black"
          />
        </div>

        <div>
          <label className="block font-bold uppercase mb-2 text-black">
            Jacket
          </label>
          <input
            type="text"
            name="jacket"
            value={formData.jacket}
            onChange={handleChange}
            placeholder="e.g., Castelli Perfetto"
            className="w-full p-3 border-4 border-black bg-white text-black font-mono placeholder-black"
          />
        </div>

        <div>
          <label className="block font-bold uppercase mb-2 text-black">
            Jersey
          </label>
          <input
            type="text"
            name="jersey"
            value={formData.jersey}
            onChange={handleChange}
            placeholder="e.g., Team Sky Long Sleeve"
            className="w-full p-3 border-4 border-black bg-white text-black font-mono placeholder-black"
          />
        </div>

        <div>
          <label className="block font-bold uppercase mb-2 text-black">
            Shorts/Tights
          </label>
          <input
            type="text"
            name="shorts"
            value={formData.shorts}
            onChange={handleChange}
            placeholder="e.g., Rapha Core Bib Shorts"
            className="w-full p-3 border-4 border-black bg-white text-black font-mono placeholder-black"
          />
        </div>

        <div>
          <label className="block font-bold uppercase mb-2 text-black">
            Shoes
          </label>
          <input
            type="text"
            name="shoes"
            value={formData.shoes}
            onChange={handleChange}
            placeholder="e.g., Specialized S-Works"
            className="w-full p-3 border-4 border-black bg-white text-black font-mono placeholder-black"
          />
        </div>

        <div>
          <label className="block font-bold uppercase mb-2 text-black">
            Gloves
          </label>
          <input
            type="text"
            name="gloves"
            value={formData.gloves}
            onChange={handleChange}
            placeholder="e.g., Castelli Diluvio"
            className="w-full p-3 border-4 border-black bg-white text-black font-mono placeholder-black"
          />
        </div>

        <div>
          <label className="block font-bold uppercase mb-2 text-black">
            Accessories
          </label>
          <input
            type="text"
            name="accessories"
            value={formData.accessories}
            onChange={handleChange}
            placeholder="e.g., Leg warmers, arm warmers"
            className="w-full p-3 border-4 border-black bg-white text-black font-mono placeholder-black"
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="block font-bold uppercase mb-2 text-black">
          Notes
        </label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          placeholder="How did this gear combination work?"
          rows={3}
          className="w-full p-3 border-4 border-black bg-white text-black font-mono placeholder-black"
        />
      </div>

      <button
        type="submit"
        disabled={createSession.isPending}
        className="mt-8 w-full bg-black text-white py-3 px-6 border-4 border-black font-extrabold uppercase tracking-wide hover:bg-white hover:text-black transition-colors"
      >
        {createSession.isPending ? "Saving..." : "Save Session"}
      </button>

      {createSession.error && (
        <div className="mt-4 text-red-700 font-bold border-4 border-black p-2 bg-white">
          Error: {createSession.error.message}
        </div>
      )}
    </form>
  );
};

export default TrainingForm;
