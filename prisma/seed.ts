import { db } from "./db";

export async function seedTrainingSessions() {
  const mockedSessions = [
    {
      date: "2025-09-01",
      weather: "sunny",
      temperature: 25,
      helmet: "Giro Aether",
      jacket: "Castelli Perfetto",
      jersey: "Team Sky Long Sleeve",
      shorts: "Rapha Core Bib Shorts",
      shoes: "Specialized S-Works",
      gloves: "Castelli Diluvio",
      accessories: "Leg warmers",
      notes: "Seeded session for testing",
    },
    {
      date: "2025-09-02",
      weather: "cloudy",
      temperature: 18,
      helmet: "Kask Protone",
      jacket: "Rapha Classic",
      jersey: "Ineos Jersey",
      shorts: "Assos Shorts",
      shoes: "Shimano RC9",
      gloves: "Pearl Izumi",
      accessories: "Neck gaiter",
      notes: "Another seeded session",
    },
  ];

  await db.trainingSession.createMany({ data: mockedSessions });
}

if (require.main === module) {
  seedTrainingSessions()
    .then(async () => {
      await db.$disconnect();
    })
    .catch(async (e) => {
      console.error(e);
      await db.$disconnect();
      process.exit(1);
    });
}
