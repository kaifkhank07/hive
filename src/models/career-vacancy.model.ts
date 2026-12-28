import mongoose, { Schema, type Document, type Model } from "mongoose";
import "./city.model";

export interface ICareerVacancyDocument extends Document {
  title: string;
  slug: string;
  locations: mongoose.Types.ObjectId[];
  summary: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CareerVacancySchema = new Schema<ICareerVacancyDocument>(
  {
    title: {
      type: String,
      required: [true, "Vacancy title is required"],
      trim: true,
      maxlength: [150, "Vacancy title cannot exceed 150 characters"],
    },
    slug: {
      type: String,
      required: [true, "Slug is required"],
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    locations: {
      type: [
        {
          type: Schema.Types.ObjectId,
          ref: "City",
          required: true,
        },
      ],
      validate: {
        validator: (val: unknown[]) => Array.isArray(val) && val.length > 0,
        message: "At least one location (city) is required",
      },
      index: true,
    },
    summary: {
      type: String,
      required: [true, "Vacancy summary is required"],
      trim: true,
      maxlength: [2000, "Vacancy summary cannot exceed 2000 characters"],
    },
    sortOrder: {
      type: Number,
      default: 0,
      index: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

CareerVacancySchema.index(
  { title: 1 },
  { unique: true, collation: { locale: "en", strength: 2 } }
);

export const CareerVacancy: Model<ICareerVacancyDocument> =
  (mongoose.models.CareerVacancy as Model<ICareerVacancyDocument>) ||
  mongoose.model<ICareerVacancyDocument>("CareerVacancy", CareerVacancySchema);

export default CareerVacancy;
