import mongoose, { Schema, Document, Model } from "mongoose"

export type InterviewStatus = "scheduled" | "completed" | "cancelled"
export type InterviewType = "technical" | "hr" | "group-discussion" | "final"

export interface IInterview extends Document {
  _id: mongoose.Types.ObjectId
  applicationId: mongoose.Types.ObjectId
  studentId: mongoose.Types.ObjectId
  companyId: mongoose.Types.ObjectId
  jobId: mongoose.Types.ObjectId
  scheduledAt: Date
  duration: number // in minutes
  type: InterviewType
  location: string
  meetingLink?: string
  notes?: string
  status: InterviewStatus
  feedback?: string
  createdAt: Date
  updatedAt: Date
}

const InterviewSchema = new Schema<IInterview>(
  {
    applicationId: {
      type: Schema.Types.ObjectId,
      ref: "Application",
      required: true,
    },
    studentId: { type: Schema.Types.ObjectId, ref: "Student", required: true },
    companyId: { type: Schema.Types.ObjectId, ref: "Company", required: true },
    jobId: { type: Schema.Types.ObjectId, ref: "Job", required: true },
    scheduledAt: { type: Date, required: true },
    duration: { type: Number, default: 60 },
    type: {
      type: String,
      enum: ["technical", "hr", "group-discussion", "final"],
      required: true,
    },
    location: { type: String, required: true },
    meetingLink: { type: String },
    notes: { type: String },
    status: {
      type: String,
      enum: ["scheduled", "completed", "cancelled"],
      default: "scheduled",
    },
    feedback: { type: String },
  },
  { timestamps: true }
)

export const Interview: Model<IInterview> =
  mongoose.models.Interview ||
  mongoose.model<IInterview>("Interview", InterviewSchema)
