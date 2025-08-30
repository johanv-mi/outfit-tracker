import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { TrainingSession } from "../types/training";

const API_BASE = "/api/sessions";

export const useTrainingSessions = () => {
  return useQuery({
    queryKey: ["training-sessions"],
    queryFn: async (): Promise<TrainingSession[]> => {
      const response = await fetch(API_BASE);
      if (!response.ok) throw new Error("Failed to fetch sessions");
      return response.json();
    },
  });
};

export const useCreateSession = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      session: Omit<TrainingSession, "id" | "createdAt" | "updatedAt">
    ) => {
      const response = await fetch(API_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(session),
      });
      if (!response.ok) throw new Error("Failed to create session");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["training-sessions"] });
    },
  });
};
