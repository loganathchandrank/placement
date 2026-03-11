import { NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import { Admin } from "@/lib/models"
import { verifyPassword, generateToken, setAuthCookie, hashPassword } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase()

    const body = await request.json()
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      )
    }

    // Check if any admin exists, if not create default admin
    const adminCount = await Admin.countDocuments()
    if (adminCount === 0) {
      const hashedPassword = await hashPassword("admin123")
      await Admin.create({
        name: "Admin",
        email: "admin@placement.com",
        password: hashedPassword,
        role: "super-admin",
      })
    }

    const admin = await Admin.findOne({ email })

    if (!admin) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      )
    }

    const isValid = await verifyPassword(password, admin.password)

    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      )
    }

    const token = generateToken({
      id: admin._id.toString(),
      email: admin.email,
      role: "admin",
      name: admin.name,
    })

    await setAuthCookie(token)

    return NextResponse.json({
      message: "Login successful",
      user: {
        id: admin._id.toString(),
        name: admin.name,
        email: admin.email,
        role: "admin",
      },
    })
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
