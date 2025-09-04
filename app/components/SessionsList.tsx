"use client";

import {
  useDeleteSession,
  useTrainingSessions,
} from "@/hooks/useTrainginSessions";
import React from "react";

const SessionsList: React.FC = () => {
  const { data: sessions, isLoading, error } = useTrainingSessions();
  const deleteSession = useDeleteSession();

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto p-8 border-4 border-black bg-white">
        <div className="text-center p-8 font-mono text-black uppercase">
          <div className="animate-spin h-12 w-12 border-4 border-black border-t-transparent mx-auto mb-6"></div>
          <p>Loading training sessions...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-8 border-4 border-black bg-white">
        <div className="text-center p-8 font-mono text-red-700 border-4 border-black">
          Error loading sessions
          <p className="mt-2">{error.message}</p>
        </div>
      </div>
    );
  }

  if (!sessions || sessions.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-8 border-4 border-black bg-white">
        <h2 className="text-3xl font-extrabold mb-6 uppercase border-b-4 border-black pb-2">
          Training Sessions
        </h2>
        <div className="text-center p-12 bg-mauve-200 border-4 border-black font-mono">
          <div className="text-6xl mb-4">🚴</div>
          <p>No training sessions logged yet.</p>
          <p className="mt-2 text-sm">Start by logging your first session!</p>
        </div>
      </div>
    );
  }

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this training session?")) {
      try {
        await deleteSession.mutateAsync(id);
      } catch (error) {
        if (error instanceof Error) {
          alert(`Failed to delete session: ${error.message}`);
        } else {
          alert("Failed to delete session, please try again");
        }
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
    <div className="max-w-4xl mx-auto p-8 border-4 border-black bg-rose-300">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-extrabold uppercase border-b-4 border-black pb-2">
          Training Sessions
        </h2>
        <div className="text-sm font-mono text-black">
          {sessions.length} session{sessions.length !== 1 ? "s" : ""} logged
        </div>
      </div>

      <div className="grid gap-6" data-cy="sessions-list">
        {sessions.map((session) => (
          <div
            key={session.id}
            className="bg-white p-6 border-4 border-black font-mono"
            data-cy="session-item"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <span className="font-extrabold text-lg" data-cy="session-date">
                  {formatDate(session.date)}
                </span>
                <span
                  className="text-sm border-4 border-black px-3 py-1 uppercase flex items-center gap-1"
                  data-cy="session-weather"
                >
                  {getWeatherEmoji(session.weather)} {session.weather} -{" "}
                  {session.temperature}°C
                </span>
              </div>
              <button
                onClick={() => handleDelete(session.id!)}
                disabled={deleteSession.isPending}
                data-cy="delete-button"
                className="bg-black text-white px-3 py-1 border-4 border-black font-bold uppercase hover:bg-white hover:text-black transition-colors disabled:opacity-50"
              >
                {deleteSession.isPending ? "Deleting..." : "Delete"}
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 text-sm mb-4">
              {session.helmet && (
                <div className="p-3 border-4 border-black ">
                  <div className="font-bold uppercase">Helmet</div>
                  <div>{session.helmet}</div>
                </div>
              )}
              {session.jacket && (
                <div className="p-3 border-4 border-black ">
                  <div className="font-bold uppercase">Jacket</div>
                  <div>{session.jacket}</div>
                </div>
              )}
              {session.jersey && (
                <div className="p-3 border-4 border-black ">
                  <div className="font-bold uppercase">Jersey</div>
                  <div>{session.jersey}</div>
                </div>
              )}
              {session.shorts && (
                <div className="p-3 border-4 border-black">
                  <div className="font-bold uppercase">Shorts</div>
                  <div>{session.shorts}</div>
                </div>
              )}
              {session.shoes && (
                <div className="p-3 border-4 border-black">
                  <div className="font-bold uppercase">Shoes</div>
                  <div>{session.shoes}</div>
                </div>
              )}
              {session.gloves && (
                <div className="p-3 border-4 border-black">
                  <div className="font-bold uppercase">Gloves</div>
                  <div>{session.gloves}</div>
                </div>
              )}
              {session.accessories && (
                <div className="p-3 border-4 border-black">
                  <div className="font-bold uppercase">Accessories</div>
                  <div>{session.accessories}</div>
                </div>
              )}
            </div>

            {session.notes && (
              <div className="border-t-4 border-black pt-4">
                <div className="font-bold uppercase mb-2">Notes</div>
                <div>{session.notes}</div>
              </div>
            )}
          </div>
        ))}
      </div>

      {deleteSession.error && (
        <div className="mt-6 p-4 border-4 border-black bg-white text-red-700 font-mono">
          Error deleting session: {deleteSession.error.message}
        </div>
      )}
    </div>
  );
};

export default SessionsList;
