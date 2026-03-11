import { NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import { Company } from "@/lib/models"
import { hashPassword, generateToken, setAuthCookie } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase()

    const body = await request.json()
    const {
      name,
      email,
      password,
      website,
      industry,
      description,
      location,
      contactPerson,
      contactPhone,
    } = body

    if (
      !name ||
      !email ||
      !password ||
      !industry ||
      !description ||
      !location ||
      !contactPerson ||
      !contactPhone
    ) {
      return NextResponse.json(
        { error: "All required fields must be provided" },
        { status: 400 }
      )
    }

    const existingCompany = await Company.findOne({ email })

    if (existingCompany) {
      return NextResponse.json(
        { error: "Company with this email already exists" },
        { status: 409 }
      )
    }

    const hashedPassword = await hashPassword(password)

    const company = await Company.create({
      name,
      email,
      password: hashedPassword,
      website,
      industry,
      description,
      location,
      contactPerson,
      contactPhone,
      isVerified: false,
    })

    const token = generateToken({
      id: company._id.toString(),
      email: company.email,
      role: "company",
      name: company.name,
    })

    await setAuthCookie(token)

    return NextResponse.json({
      message: "Registration successful",
      user: {
        id: company._id.toString(),
        name: company.name,
        email: company.email,
        role: "company",
      },
    })
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
