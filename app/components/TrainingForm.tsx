import { TrainingSession } from "@/generated/prisma";
import { useCreateSession } from "@/hooks/useTrainginSessions";
import { useState } from "react";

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
      alert("Failed to save session");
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
      className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md"
    >
      <h2 className="text-2xl font-bold mb-6">Log Training Session</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full p-2 border border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Weather</label>
          <select
            name="weather"
            value={formData.weather}
            onChange={handleChange}
            required
            className="w-full p-2 border border-gray-300 rounded-md"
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
          <label className="block text-sm font-medium mb-1">
            Temperature (°C)
          </label>
          <input
            type="number"
            name="temperature"
            value={formData.temperature}
            onChange={handleChange}
            required
            className="w-full p-2 border border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Helmet</label>
          <input
            type="text"
            name="helmet"
            value={formData.helmet}
            onChange={handleChange}
            placeholder="e.g., Giro Aether"
            className="w-full p-2 border border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Jacket</label>
          <input
            type="text"
            name="jacket"
            value={formData.jacket}
            onChange={handleChange}
            placeholder="e.g., Castelli Perfetto"
            className="w-full p-2 border border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Jersey</label>
          <input
            type="text"
            name="jersey"
            value={formData.jersey}
            onChange={handleChange}
            placeholder="e.g., Team Sky Long Sleeve"
            className="w-full p-2 border border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Shorts/Tights
          </label>
          <input
            type="text"
            name="shorts"
            value={formData.shorts}
            onChange={handleChange}
            placeholder="e.g., Rapha Core Bib Shorts"
            className="w-full p-2 border border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Shoes</label>
          <input
            type="text"
            name="shoes"
            value={formData.shoes}
            onChange={handleChange}
            placeholder="e.g., Specialized S-Works"
            className="w-full p-2 border border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Gloves</label>
          <input
            type="text"
            name="gloves"
            value={formData.gloves}
            onChange={handleChange}
            placeholder="e.g., Castelli Diluvio"
            className="w-full p-2 border border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Accessories</label>
          <input
            type="text"
            name="accessories"
            value={formData.accessories}
            onChange={handleChange}
            placeholder="e.g., Leg warmers, arm warmers"
            className="w-full p-2 border border-gray-300 rounded-md"
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-sm font-medium mb-1">Notes</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          placeholder="How did this gear combination work?"
          rows={3}
          className="w-full p-2 border border-gray-300 rounded-md"
        />
      </div>

      <button
        type="submit"
        disabled={createSession.isPending}
        className="mt-6 w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {createSession.isPending ? "Saving..." : "Save Session"}
      </button>

      {createSession.error && (
        <div className="mt-2 text-red-600 text-sm">
          Error: {createSession.error.message}
        </div>
      )}
    </form>
  );
};

export default TrainingForm;
