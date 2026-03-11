import { NextResponse } from "next/server"
import { getAuthFromCookie } from "@/lib/auth"

export async function GET() {
  try {
    const auth = await getAuthFromCookie()

    if (!auth) {
      return NextResponse.json({ user: null }, { status: 401 })
    }

    return NextResponse.json({
      user: {
        id: auth.id,
        name: auth.name,
        email: auth.email,
        role: auth.role,
      },
    })
  } catch (error) {
    console.error("Auth check error:", error)
    return NextResponse.json({ user: null }, { status: 401 })
  }
}
