import mongoose, { Schema, Document, Model } from "mongoose"

export interface IStudent extends Document {
  _id: mongoose.Types.ObjectId
  name: string
  email: string
  password: string
  phone: string
  department: string
  rollNumber: string
  cgpa: number
  skills: string[]
  resumeUrl?: string
  profileCompleted: boolean
  createdAt: Date
  updatedAt: Date
}

const StudentSchema = new Schema<IStudent>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    department: { type: String, required: true },
    rollNumber: { type: String, required: true, unique: true },
    cgpa: { type: Number, required: true, min: 0, max: 10 },
    skills: [{ type: String }],
    resumeUrl: { type: String },
    profileCompleted: { type: Boolean, default: false },
  },
  { timestamps: true }
)

export const Student: Model<IStudent> =
  mongoose.models.Student || mongoose.model<IStudent>("Student", StudentSchema)
