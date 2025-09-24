import { email, z } from "zod"

export const loginSchema = z.object({
    email: z.string().email('Invalid email'),
    password: z.string().min(6, 'Password too short')
})

export const productSchema = z.object({
    name: z.string().min(1, 'Name required'),
    sku: z.string().min(1, 'SKU required'),
    price: z.number().int().nonnegative('Stock must be non-negative')
})