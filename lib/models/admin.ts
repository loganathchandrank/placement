import mongoose, { Schema, Document, Model } from "mongoose"

export interface IAdmin extends Document {
  _id: mongoose.Types.ObjectId
  name: string
  email: string
  password: string
  role: "super-admin" | "admin"
  createdAt: Date
  updatedAt: Date
}

const AdminSchema = new Schema<IAdmin>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["super-admin", "admin"],
      default: "admin",
    },
  },
  { timestamps: true }
)

export const Admin: Model<IAdmin> =
  mongoose.models.Admin || mongoose.model<IAdmin>("Admin", AdminSchema)
