import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import connectToDatabase from "../src/lib/mongodb";
import { Admin } from "../src/models/admin.model";

async function runSeed() {
  const name = (process.env.DEFAULT_ADMIN_NAME || "Hive Admin").trim();
  const email = (process.env.DEFAULT_ADMIN_EMAIL || "").toLowerCase().trim();
  const password = process.env.DEFAULT_ADMIN_PASSWORD || "";

  if (!email) {
    console.error("Error: DEFAULT_ADMIN_EMAIL is missing in .env");
    process.exit(1);
  }

  if (password.length < 6) {
    console.error("Error: DEFAULT_ADMIN_PASSWORD must be at least 6 characters.");
    process.exit(1);
  }

  try {
    await connectToDatabase();

    const existing = await Admin.findOne({ email });
    if (existing) {
      console.log(`Admin "${email}" already exists (status: ${existing.status}).`);
    } else {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      await Admin.create({
        name,
        email,
        password: hashedPassword,
        status: "active",
      });

      console.log(`Default admin "${email}" created successfully.`);
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Admin seed failed:", error);
    await mongoose.disconnect().catch(() => {});
    process.exit(1);
  }
}

runSeed();
