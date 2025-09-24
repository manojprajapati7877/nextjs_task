import jwt from "jsonwebtoken"
import { cookies } from "next/headers"

const JWT_SECRET = process.env.JWT_SECRET

export function signJWT(payload) {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" })
}
export function verifyJWT(token) {
    try {
        return jwt.verify(token, JWT_SECRET)
    } catch (error) {
        return null
    }
}

export function getAuthCookie() {
    const cookieStore = cookies()
    return cookieStore.get('authToken')?.value;
}