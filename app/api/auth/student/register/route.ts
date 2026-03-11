import { NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import { Student } from "@/lib/models"
import { hashPassword, generateToken, setAuthCookie } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase()

    const body = await request.json()
    const { name, email, password, phone, department, rollNumber, cgpa } = body

    // Validate required fields
    if (!name || !email || !password || !phone || !department || !rollNumber || cgpa === undefined) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      )
    }

    // Check if student already exists
    const existingStudent = await Student.findOne({
      $or: [{ email }, { rollNumber }],
    })

    if (existingStudent) {
      return NextResponse.json(
        { error: "Student with this email or roll number already exists" },
        { status: 409 }
      )
    }

    // Hash password and create student
    const hashedPassword = await hashPassword(password)

    const student = await Student.create({
      name,
      email,
      password: hashedPassword,
      phone,
      department,
      rollNumber,
      cgpa: parseFloat(cgpa),
      skills: [],
      profileCompleted: false,
    })

    // Generate token and set cookie
    const token = generateToken({
      id: student._id.toString(),
      email: student.email,
      role: "student",
      name: student.name,
    })

    await setAuthCookie(token)

    return NextResponse.json({
      message: "Registration successful",
      user: {
        id: student._id.toString(),
        name: student.name,
        email: student.email,
        role: "student",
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
