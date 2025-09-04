import { TrainingSession } from "@/generated/prisma";
import { useCreateSession } from "@/hooks/useTrainginSessions";
import { trainingSessionSchema } from "@/lib/validation";
import { useEffect, useState } from "react";
import { z } from "zod";

type TrainingFormData = Omit<
  TrainingSession,
  "id" | "createdAt" | "updatedAt"
> & { notes?: string };

type ValidationErrors = {
  [K in keyof TrainingFormData]?: string;
};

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

  const [errors, setErrors] = useState<ValidationErrors>({});

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch("/api/weather");
        if (!res.ok) throw new Error("Weather fetch failed");
        const data = await res.json();

        setFormData((prev) => ({
          ...prev,
          weather: prev.weather || data.weather || "",
          temperature: data.temperature ?? prev.temperature,
        }));
      } catch (err) {
        console.error("Failed to fetch weather", err);
      }
    };

    fetchWeather();
  }, []);

  const validateForm = (data: TrainingFormData): boolean => {
    try {
      trainingSessionSchema.parse(data);
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: ValidationErrors = {};
        error.issues.forEach((err) => {
          if (err.path.length > 0) {
            const fieldName = err.path[0] as keyof TrainingFormData;
            newErrors[fieldName] = err.message;
          }
        });
        setErrors(newErrors);
      }
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm(formData)) {
      return;
    }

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
      setErrors({});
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
    const fieldName = name as keyof TrainingFormData;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));

    if (errors[fieldName]) {
      setErrors((prev) => ({
        ...prev,
        [fieldName]: undefined,
      }));
    }
  };

  const getInputClassName = (fieldName: keyof TrainingFormData) => {
    const baseClass = "w-full p-3 border-4 bg-white text-black font-mono";
    const errorClass = errors[fieldName] ? "border-red-500" : "border-black";
    return `${baseClass} ${errorClass}`;
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl mx-auto p-8 bg-rose-300 border-4 border-black"
      data-cy="training-form"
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
            data-cy="date-input"
            value={formData.date}
            onChange={handleChange}
            required
            className={getInputClassName("date")}
          />
          {errors.date && (
            <p className="mt-1 text-red-700 font-bold text-sm">{errors.date}</p>
          )}
        </div>

        <div>
          <label className="block font-bold uppercase mb-2 text-black">
            Weather
          </label>
          <select
            name="weather"
            data-cy="weather-select"
            value={formData.weather}
            onChange={handleChange}
            required
            className={getInputClassName("weather")}
          >
            <option value="">Select weather</option>
            <option value="sunny">Sunny</option>
            <option value="cloudy">Cloudy</option>
            <option value="rainy">Rainy</option>
            <option value="windy">Windy</option>
            <option value="cold">Cold</option>
          </select>
          {errors.weather && (
            <p className="mt-1 text-red-700 font-bold text-sm">
              {errors.weather}
            </p>
          )}
        </div>

        <div>
          <label className="block font-bold uppercase mb-2 text-black">
            Temperature (°C)
          </label>
          <input
            type="number"
            name="temperature"
            data-cy="temperature-input"
            value={formData.temperature}
            onChange={handleChange}
            required
            className={getInputClassName("temperature")}
          />
          {errors.temperature && (
            <p
              className="mt-1 text-red-700 font-bold text-sm"
              data-cy="temperature-error"
            >
              {errors.temperature}
            </p>
          )}
        </div>

        <div>
          <label className="block font-bold uppercase mb-2 text-black">
            Helmet
          </label>
          <input
            type="text"
            name="helmet"
            data-cy="helmet-input"
            value={formData.helmet}
            onChange={handleChange}
            placeholder="e.g., Giro Aether"
            className={`${getInputClassName("helmet")} placeholder-black`}
          />
          {errors.helmet && (
            <p
              className="mt-1 text-red-700 font-bold text-sm"
              data-cy="helmet-error"
            >
              {errors.helmet}
            </p>
          )}
        </div>

        <div>
          <label className="block font-bold uppercase mb-2 text-black">
            Jacket
          </label>
          <input
            type="text"
            name="jacket"
            data-cy="jacket-input"
            value={formData.jacket}
            onChange={handleChange}
            placeholder="e.g., Castelli Perfetto"
            className={`${getInputClassName("jacket")} placeholder-black`}
          />
          {errors.jacket && (
            <p className="mt-1 text-red-700 font-bold text-sm">
              {errors.jacket}
            </p>
          )}
        </div>

        <div>
          <label className="block font-bold uppercase mb-2 text-black">
            Jersey
          </label>
          <input
            type="text"
            name="jersey"
            data-cy="jersey-input"
            value={formData.jersey}
            onChange={handleChange}
            placeholder="e.g., Team Sky Long Sleeve"
            className={`${getInputClassName("jersey")} placeholder-black`}
          />
          {errors.jersey && (
            <p className="mt-1 text-red-700 font-bold text-sm">
              {errors.jersey}
            </p>
          )}
        </div>

        <div>
          <label className="block font-bold uppercase mb-2 text-black">
            Shorts/Tights
          </label>
          <input
            type="text"
            name="shorts"
            data-cy="shorts-input"
            value={formData.shorts}
            onChange={handleChange}
            placeholder="e.g., Rapha Core Bib Shorts"
            className={`${getInputClassName("shorts")} placeholder-black`}
          />
          {errors.shorts && (
            <p className="mt-1 text-red-700 font-bold text-sm">
              {errors.shorts}
            </p>
          )}
        </div>

        <div>
          <label className="block font-bold uppercase mb-2 text-black">
            Shoes
          </label>
          <input
            type="text"
            name="shoes"
            data-cy="shoes-input"
            value={formData.shoes}
            onChange={handleChange}
            placeholder="e.g., Specialized S-Works"
            className={`${getInputClassName("shoes")} placeholder-black`}
          />
          {errors.shoes && (
            <p className="mt-1 text-red-700 font-bold text-sm">
              {errors.shoes}
            </p>
          )}
        </div>

        <div>
          <label className="block font-bold uppercase mb-2 text-black">
            Gloves
          </label>
          <input
            type="text"
            name="gloves"
            data-cy="gloves-input"
            value={formData.gloves}
            onChange={handleChange}
            placeholder="e.g., Castelli Diluvio"
            className={`${getInputClassName("gloves")} placeholder-black`}
          />
          {errors.gloves && (
            <p className="mt-1 text-red-700 font-bold text-sm">
              {errors.gloves}
            </p>
          )}
        </div>

        <div>
          <label className="block font-bold uppercase mb-2 text-black">
            Accessories
          </label>
          <input
            type="text"
            name="accessories"
            data-cy="accessories-input"
            value={formData.accessories}
            onChange={handleChange}
            placeholder="e.g., Leg warmers, arm warmers"
            className={`${getInputClassName("accessories")} placeholder-black`}
          />
          {errors.accessories && (
            <p className="mt-1 text-red-700 font-bold text-sm">
              {errors.accessories}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <label className="block font-bold uppercase mb-2 text-black">
          Notes
        </label>
        <textarea
          name="notes"
          data-cy="notes-textarea"
          value={formData.notes}
          onChange={handleChange}
          placeholder="How did this gear combination work?"
          rows={3}
          className={`${getInputClassName("notes")} placeholder-black`}
        />
        {errors.notes && (
          <p
            className="mt-1 text-red-700 font-bold text-sm"
            data-cy="notes-error"
          >
            {errors.notes}
          </p>
        )}
      </div>

      <button
        type="submit"
        data-cy="save-button"
        disabled={createSession.isPending}
        className="mt-8 w-full bg-black text-white py-3 px-6 border-4 border-black font-extrabold uppercase tracking-wide hover:bg-white hover:text-black transition-colors"
      >
        {createSession.isPending ? "Saving..." : "Save Session"}
      </button>

      {createSession.error && (
        <div
          data-cy="form-error"
          className="mt-4 text-red-700 font-bold border-4 border-black p-2 bg-white"
        >
          Error: {createSession.error.message}
        </div>
      )}
    </form>
  );
};

export default TrainingForm;
