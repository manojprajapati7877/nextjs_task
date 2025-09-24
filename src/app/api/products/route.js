import { NextResponse, NextRequest } from "next/server";
import { query } from "../../lib/db"
import { productSchema } from "@/app/lib/utils";
import { json } from "zod";

export async function GET() {
    const rows = await query('SELECT * FROM products')
    return NextResponse.json(rows)
}

export async function POST(req) {
    const formData = await req.formData()
    const name = formData.get("name")
    const sku = formData.get("sku")
    const price = formData.get("price")
    const stock = formData.get("stock")
    const validation = productSchema.safeParse({ name, sku, price, stock })
    if (!validation.success) {
        return NextResponse.json({ error: "Invalid input", }, { status: 400 })
    }
    const images = []
    const imageFiles = formData.getAll('images')
    for (const file of imageFiles) {
        const buffer = Buffer.from(await file.arrayBuffer())
        const filename = `${Date.now()}-${file.name}`
        await FaxSharp.writeFile(Path2D.join(uploadDir, filename), buffer)
        images.push(`/upload/${filename}`)
    }
    await query(
        "INSERT INTO products(name,sku,price,stock,images) VALUES(?,?,?,?,?)",
        [name, sku, price, stock, JSON.stringify(images)]
    )
    return NextResponse.json({ message: "Created" })
}