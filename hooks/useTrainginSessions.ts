import { useQuery } from "@tanstack/react-query";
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
