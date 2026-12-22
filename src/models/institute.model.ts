import mongoose, { Schema, type Document, type Model } from "mongoose";
import type { IFileOption } from "@/types/general.types";
import "./city.model";

export interface IInstituteDocument extends Document {
  name: string;
  slug: string;
  image?: IFileOption;
  isActive: boolean;
  city: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const InstituteImageSchema = new Schema<IFileOption>(
  {
    url: { type: String, required: true, trim: true },
    publickey: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const InstituteSchema = new Schema<IInstituteDocument>(
  {
    name: {
      type: String,
      required: [true, "Institute name is required"],
      trim: true,
      maxlength: [200, "Institute name cannot exceed 200 characters"],
    },
    slug: {
      type: String,
      required: [true, "Slug is required"],
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    image: {
      type: InstituteImageSchema,
      required: false,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    city: {
      type: Schema.Types.ObjectId,
      ref: "City",
      required: [true, "City reference is required"],
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

InstituteSchema.index(
  { city: 1, name: 1 },
  { unique: true, collation: { locale: "en", strength: 2 } }
);

if (
  process.env.NODE_ENV !== "production" &&
  mongoose.models.Institute &&
  !mongoose.models.Institute.schema.path("image")
) {
  mongoose.deleteModel("Institute");
}

export const Institute: Model<IInstituteDocument> =
  (mongoose.models.Institute as Model<IInstituteDocument>) ||
  mongoose.model<IInstituteDocument>("Institute", InstituteSchema);

export default Institute;
