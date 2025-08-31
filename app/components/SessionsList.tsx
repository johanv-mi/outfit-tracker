"use client";

import {
  useDeleteSession,
  useTrainingSessions,
} from "@/hooks/useTrainginSessions";
import { TrainingSession } from "@/types/training";
import React from "react";

const SessionsList: React.FC = () => {
  const { data: sessions, isLoading, error } = useTrainingSessions();
  const deleteSession = useDeleteSession();

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center p-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading training sessions...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center p-8">
          <div className="text-red-600 mb-2">⚠️ Error loading sessions</div>
          <p className="text-gray-600">{error.message}</p>
        </div>
      </div>
    );
  }

  if (!sessions || sessions.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-6">Training Sessions</h2>
        <div className="text-center p-8 bg-gray-50 rounded-lg">
          <div className="text-gray-400 text-6xl mb-4">🚴</div>
          <p className="text-gray-600">No training sessions logged yet.</p>
          <p className="text-gray-500 text-sm mt-2">
            Start by logging your first session!
          </p>
        </div>
      </div>
    );
  }

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this training session?")) {
      try {
        await deleteSession.mutateAsync(id);
      } catch (error) {
        alert("Failed to delete session. Please try again.");
      }
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getWeatherEmoji = (weather: string) => {
    const weatherEmojis: { [key: string]: string } = {
      sunny: "☀️",
      cloudy: "☁️",
      rainy: "🌧️",
      windy: "💨",
      cold: "❄️",
    };
    return weatherEmojis[weather] || "🌤️";
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Training Sessions</h2>
        <div className="text-sm text-gray-500">
          {sessions.length} session{sessions.length !== 1 ? "s" : ""} logged
        </div>
      </div>

      <div className="grid gap-4">
        {sessions.map((session: TrainingSession) => (
          <div
            key={session._id}
            className="bg-white p-6 rounded-lg shadow-md border hover:shadow-lg transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <span className="font-semibold text-lg">
                  {formatDate(session.date)}
                </span>
                <span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full flex items-center gap-1">
                  {getWeatherEmoji(session.weather)}
                  {session.weather} - {session.temperature}°C
                </span>
              </div>
              <button
                onClick={() => handleDelete(session._id!)}
                disabled={deleteSession.isPending}
                className="text-red-600 hover:text-red-800 text-sm px-2 py-1 rounded hover:bg-red-50 transition-colors disabled:opacity-50"
              >
                {deleteSession.isPending ? "Deleting..." : "Delete"}
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 text-sm mb-4">
              {session.helmet && (
                <div className="bg-gray-50 p-2 rounded">
                  <div className="font-medium text-gray-700">Helmet</div>
                  <div className="text-gray-600">{session.helmet}</div>
                </div>
              )}
              {session.jacket && (
                <div className="bg-gray-50 p-2 rounded">
                  <div className="font-medium text-gray-700">Jacket</div>
                  <div className="text-gray-600">{session.jacket}</div>
                </div>
              )}
              {session.jersey && (
                <div className="bg-gray-50 p-2 rounded">
                  <div className="font-medium text-gray-700">Jersey</div>
                  <div className="text-gray-600">{session.jersey}</div>
                </div>
              )}
              {session.shorts && (
                <div className="bg-gray-50 p-2 rounded">
                  <div className="font-medium text-gray-700">Shorts</div>
                  <div className="text-gray-600">{session.shorts}</div>
                </div>
              )}
              {session.shoes && (
                <div className="bg-gray-50 p-2 rounded">
                  <div className="font-medium text-gray-700">Shoes</div>
                  <div className="text-gray-600">{session.shoes}</div>
                </div>
              )}
              {session.gloves && (
                <div className="bg-gray-50 p-2 rounded">
                  <div className="font-medium text-gray-700">Gloves</div>
                  <div className="text-gray-600">{session.gloves}</div>
                </div>
              )}
              {session.accessories && (
                <div className="bg-gray-50 p-2 rounded">
                  <div className="font-medium text-gray-700">Accessories</div>
                  <div className="text-gray-600">{session.accessories}</div>
                </div>
              )}
            </div>

            {session.notes && (
              <div className="border-t pt-3">
                <div className="font-medium text-gray-700 text-sm mb-1">
                  Notes
                </div>
                <div className="text-gray-600 text-sm">{session.notes}</div>
              </div>
            )}
          </div>
        ))}
      </div>

      {deleteSession.error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          Error deleting session: {deleteSession.error.message}
        </div>
      )}
    </div>
  );
};

export default SessionsList;
