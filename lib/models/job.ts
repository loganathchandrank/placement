import mongoose, { Schema, Document, Model } from "mongoose"

export interface IJob extends Document {
  _id: mongoose.Types.ObjectId
  companyId: mongoose.Types.ObjectId
  title: string
  description: string
  requirements: string[]
  skills: string[]
  location: string
  salary: {
    min: number
    max: number
    currency: string
  }
  jobType: "full-time" | "internship" | "part-time"
  eligibility: {
    minCgpa: number
    departments: string[]
  }
  applicationDeadline: Date
  positions: number
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const JobSchema = new Schema<IJob>(
  {
    companyId: { type: Schema.Types.ObjectId, ref: "Company", required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    requirements: [{ type: String }],
    skills: [{ type: String }],
    location: { type: String, required: true },
    salary: {
      min: { type: Number, required: true },
      max: { type: Number, required: true },
      currency: { type: String, default: "INR" },
    },
    jobType: {
      type: String,
      enum: ["full-time", "internship", "part-time"],
      required: true,
    },
    eligibility: {
      minCgpa: { type: Number, default: 0 },
      departments: [{ type: String }],
    },
    applicationDeadline: { type: Date, required: true },
    positions: { type: Number, default: 1 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
)

export const Job: Model<IJob> =
  mongoose.models.Job || mongoose.model<IJob>("Job", JobSchema)
