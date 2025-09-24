import { redirect } from "next/navigation";
import { getAuthCookie } from "./lib/auth";

export default function Home() {
  const token = getAuthCookie()
  console.log("token",token)
  redirect(token ? "/products" : "/login")
}
