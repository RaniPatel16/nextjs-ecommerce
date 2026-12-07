import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "../src/lib/mongodb";
import { User } from "../src/models/User";
import { Product } from "../src/models/Product";

function loadLocalEnv() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;

  const lines = fs.readFileSync(envPath, "utf-8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim();
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

async function seed() {
  loadLocalEnv();
  await connectToDatabase();

  const productFile = path.join(process.cwd(), "scripts", "product.json");
  const rawProducts = JSON.parse(fs.readFileSync(productFile, "utf-8"));

  let createdCount = 0;
  for (const item of rawProducts) {
    const existing = await Product.findOne({ name: item.name });
    if (!existing) {
      await Product.create({
        ...item,
        rating: 0,
        numReviews: 0,
        isActive: true,
      });
      createdCount += 1;
    }
  }

  const adminEmail = "admin@novamart.com";
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash("Admin@123", 10);
    await User.create({
      name: "Store Admin",
      email: adminEmail,
      password: hashedPassword,
      role: "ADMIN",
    });
  }

  const managerEmail = "manager@novamart.com";
  const existingManager = await User.findOne({ email: managerEmail });
  if (!existingManager) {
    const hashedPassword = await bcrypt.hash("Manager@123", 10);
    await User.create({
      name: "Store Manager",
      email: managerEmail,
      password: hashedPassword,
      role: "MANAGER",
    });
  }

  const userEmail = "user@novamart.com";
  const existingUser = await User.findOne({ email: userEmail });
  if (!existingUser) {
    const hashedPassword = await bcrypt.hash("User@123", 10);
    await User.create({
      name: "Demo Customer",
      email: userEmail,
      password: hashedPassword,
      role: "USER",
    });
  }

  console.log(
    `Seed complete: ${createdCount} new products inserted (${rawProducts.length} total in product.json).`
  );
  console.log("Test Admin   -> admin@novamart.com / Admin@123");
  console.log("Test Manager -> manager@novamart.com / Manager@123");
  console.log("Test User    -> user@novamart.com / User@123");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
