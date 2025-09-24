"use client"
import { Alert, Box, Button, TextField, Typography } from '@mui/material'
import { useParams } from 'next/navigation'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { productSchema } from '../lib/utils'

const ProductsForm = ({ isEdit = false }) => {
    const params = useParams()
    const id = params.id
    const router = useRouter()
    const [images, setImages] = useState([])
    const [formData, setFormData] = useState({
        name: "",
        sku: "",
        price: 0,
        stock: 0
    })
    const[error, setError] = useState("")
    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }
    const handleSubmit = async (e) => {
        try {
            e.preventDefault()
            const validation = productSchema.safeParse({ ...formData, images: [] })
            if (!validation.success) {
                setError(validation.error.errors[0].message)
            }
            const data = new FormData()
            Object.entries(formData).forEach(([key, value]) => data.append(key, value.toString()))
            const url = isEdit ? `/api/products/${id}` : "/api/products"
            const res = await fetch(url, { method, body: data })
            if (res.ok) {
                router.push("/products")
            }
            else {
                setError("Error saving product")
            }
        } catch (error) {
            console.error("Error", error)
        }
    }
    return (
        <Box onSubmit={handleSubmit}>
            <Typography variant='h5'>{isEdit ? "Edit" : "Create"}Product</Typography>
            {error && <Alert severity='error'>{error}</Alert>}
            <TextField label="Name" name="name" value={formData.name} onChange={handleChange} margin='normal'></TextField>
            <TextField label="SKU" name="sku" value={formData.sku} onChange={handleChange} margin='normal'></TextField>
            <TextField label="Price" name="price" value={formData.price} onChange={handleChange} margin='normal'></TextField>
            <TextField label="Stock" name="stock" value={formData.stock} onChange={handleChange} margin='normal'></TextField>
            <Button type='submit'>Create</Button>
        </Box>
    )
}
export default ProductsForm