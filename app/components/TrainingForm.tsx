import { TrainingSession } from "@/generated/prisma";
import { useCreateSession } from "@/hooks/useTrainginSessions";
import { useState } from "react";

const TrainingForm: React.FC = () => {
  const createSession = useCreateSession();

  const [formData, setFormData] = useState<
    Omit<TrainingSession, "id" | "createdAt" | "updatedAt">
  >({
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
      await createSession.mutateAsync(formData);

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

  return;
};
