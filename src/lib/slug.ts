import mongoose from "mongoose";

export function createBaseSlug(text: string): string {
  if (!text || typeof text !== "string") {
    return "item";
  }

  const romanToNumber = (roman: string): string => {
    const values: Record<string, number> = {
      I: 1,
      V: 5,
      X: 10,
      L: 50,
      C: 100,
      D: 500,
      M: 1000,
    };

    let total = 0;
    for (let i = 0; i < roman.length; i++) {
      const current = values[roman[i]];
      const next = values[roman[i + 1]] || 0;
      total += current < next ? -current : current;
    }

    return String(total);
  };

  const slug = text
    .replace(/\b[IVXLCDM]+\b/gi, (roman) => romanToNumber(roman.toUpperCase()))
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");

  return slug || "item";
}

export async function generateUniqueSlug<T>(
  model: mongoose.Model<T>,
  sourceText: string,
  excludeId?: string | mongoose.Types.ObjectId
): Promise<string> {
  const baseSlug = createBaseSlug(sourceText);
  let slug = baseSlug;
  let counter = 1;

  while (true) {
    const query: Record<string, unknown> = { slug };
    if (excludeId) {
      query._id = { $ne: excludeId };
    }

    const existing = await model.exists(query);
    if (!existing) {
      return slug;
    }

    counter += 1;
    slug = `${baseSlug}-${counter}`;
  }
}
