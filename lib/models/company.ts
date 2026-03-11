import mongoose, { Schema, Document, Model } from "mongoose"

export interface ICompany extends Document {
  _id: mongoose.Types.ObjectId
  name: string
  email: string
  password: string
  website?: string
  industry: string
  description: string
  location: string
  contactPerson: string
  contactPhone: string
  isVerified: boolean
  createdAt: Date
  updatedAt: Date
}

const CompanySchema = new Schema<ICompany>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    website: { type: String },
    industry: { type: String, required: true },
    description: { type: String, required: true },
    location: { type: String, required: true },
    contactPerson: { type: String, required: true },
    contactPhone: { type: String, required: true },
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
)

export const Company: Model<ICompany> =
  mongoose.models.Company || mongoose.model<ICompany>("Company", CompanySchema)
