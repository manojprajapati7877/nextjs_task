import { NextResponse } from "next/server";
import { verifyJWT } from "./lib/auth";

export function middleware(req) {
    const token = req.cookies.get('authToken')?.value
    const protectedPath = ["/products"];
    if (protectedPath.some(path => req.nextUrl.pathname.startWith(path))) {
        if (!token || !verifyJWT(token)) {
            return NextResponse.redirect(new URL("/login", req.url))
        }
    }
    if (req.nextUrl.pathname === "/login" && token && verifyJWT(token)) {
        return NextResponse.redirect(new URL("/products", req.url))
    }
    return NextResponse.next()
}
export const config = {
    matcher: ["/products/:path*", "/login"]
}