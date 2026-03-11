import mongoose, { Schema, Document, Model } from "mongoose"

export type ApplicationStatus =
  | "pending"
  | "shortlisted"
  | "interviewed"
  | "selected"
  | "rejected"

export interface IApplication extends Document {
  _id: mongoose.Types.ObjectId
  studentId: mongoose.Types.ObjectId
  jobId: mongoose.Types.ObjectId
  companyId: mongoose.Types.ObjectId
  status: ApplicationStatus
  coverLetter?: string
  appliedAt: Date
  updatedAt: Date
}

const ApplicationSchema = new Schema<IApplication>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: "Student", required: true },
    jobId: { type: Schema.Types.ObjectId, ref: "Job", required: true },
    companyId: { type: Schema.Types.ObjectId, ref: "Company", required: true },
    status: {
      type: String,
      enum: ["pending", "shortlisted", "interviewed", "selected", "rejected"],
      default: "pending",
    },
    coverLetter: { type: String },
    appliedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
)

// Compound index to prevent duplicate applications
ApplicationSchema.index({ studentId: 1, jobId: 1 }, { unique: true })

export const Application: Model<IApplication> =
  mongoose.models.Application ||
  mongoose.model<IApplication>("Application", ApplicationSchema)
