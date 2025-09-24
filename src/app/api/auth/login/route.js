import { NextResponse } from "next/server";
import bcrypt from "bcrypt"
import { signJWT } from "@/app/lib/auth";
import { query } from "../../../lib/db"
import { loginSchema } from "@/app/lib/utils";

export async function POST(req) {
    const body = await req.json()
    const validation = loginSchema.safeParse(body)
    if (!validation.success) {
        return NextResponse.json({ error: "Invalid input", }, { status: 400 })
    }
    const { email, password } = body;
    const rows = await query('SELECT * FROM users WHERE email = ?', [email])
    const user = rows[0]
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return NextResponse.json({ error: "Invalid Credentials" }, { status: 401 })
    }
    const token = signJWT({ id: user.id, email: user.email })
    const response = NextResponse.json({ message: "Logged In" })
    response.cookies.set("authToken", token, { httpOnly: true, path: "/", sameSite: "strict" })
    return response
}