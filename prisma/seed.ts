
import { db } from "./db";

async function main() {
  const mockedTodos: Todo[] = [
    {
      id: "68adb31a0c2c50f13d0a64f3",
      text: "Feed the cat",
    },
    {
      id: "68adb31a0c2c50f13d0a64f4",
      text: "Ignore the dog",
    },
    {
      id: "68adb31a0c2c50f13d0a64f5",
      text: "Walk all the cats",
    },
  ];



main()
  .then(async () => {
    await db.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });
