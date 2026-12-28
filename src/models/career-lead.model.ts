import mongoose, { Schema, type Document, type Model } from "mongoose";
import type { IFileOption } from "@/types/general.types";
import {
  CAREER_LEAD_STATUSES,
  type CareerLeadStatus,
} from "@/types/career-lead.types";
import "./career-vacancy.model";

export interface ICareerLeadDocument extends Document {
  name: string;
  email: string;
  vacancy: mongoose.Types.ObjectId;
  resume: IFileOption;
  status: CareerLeadStatus;
  createdAt: Date;
  updatedAt: Date;
}

const CareerResumeSchema = new Schema<IFileOption>(
  {
    url: { type: String, required: [true, "Resume URL is required"], trim: true },
    publickey: {
      type: String,
      required: [true, "Resume publickey is required"],
      trim: true,
    },
  },
  { _id: false }
);

const CareerLeadSchema = new Schema<ICareerLeadDocument>(
  {
    name: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      maxlength: [100, "Full name cannot exceed 100 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      maxlength: [255, "Email cannot exceed 255 characters"],
      index: true,
    },
    vacancy: {
      type: Schema.Types.ObjectId,
      ref: "CareerVacancy",
      required: [true, "Vacancy reference is required"],
      index: true,
    },
    resume: {
      type: CareerResumeSchema,
      required: [true, "Resume attachment is required"],
    },
    status: {
      type: String,
      required: [true, "Status is required"],
      enum: {
        values: CAREER_LEAD_STATUSES,
        message: "Status must be either 'new', 'read', or 'complete'",
      },
      default: "new",
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

CareerLeadSchema.index({ createdAt: -1 });
CareerLeadSchema.index({ status: 1, createdAt: -1 });

export const CareerLead: Model<ICareerLeadDocument> =
  (mongoose.models.CareerLead as Model<ICareerLeadDocument>) ||
  mongoose.model<ICareerLeadDocument>("CareerLead", CareerLeadSchema);

export default CareerLead;
