import "dotenv/config";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { teamMembers } from "../drizzle/schema";
import { eq } from "drizzle-orm";

const teamData = [
  {
    name: "Katie Stagnaro",
    email: "katie@storyhomegroup.com",
    title: "Broker / Owner",
  },
  {
    name: "Will Story",
    email: "will@storyhomegroup.com",
    title: "Co-Founder",
  },
  {
    name: "Jenna",
    email: "jenna@storyhomegroup.com",
    title: "Agent",
  },
  {
    name: "Craig",
    email: "craig@storyhomegroup.com",
    title: "Agent",
  },
  {
    name: "Madison",
    email: "madison@storyhomegroup.com",
    title: "Agent",
  },
  {
    name: "Bryan",
    email: "bryan@storyhomegroup.com",
    title: "Agent",
  },
] as const;

async function seed() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL environment variable is required");
  }

  const client = postgres(connectionString, { prepare: false });
  const db = drizzle(client);

  console.log("🌱 Seeding team members…");

  for (const member of teamData) {
    const existing = await db
      .select({ id: teamMembers.id })
      .from(teamMembers)
      .where(eq(teamMembers.email, member.email))
      .limit(1);

    if (existing.length > 0) {
      console.log(`  ⏭  Skipped (already exists): ${member.email}`);
      continue;
    }

    await db.insert(teamMembers).values({
      name: member.name,
      email: member.email,
      title: member.title,
      isActive: true,
    });

    console.log(`  ✅ Inserted: ${member.name} <${member.email}>`);
  }

  console.log("✨ Seed complete.");
  await client.end();
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
