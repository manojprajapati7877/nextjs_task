"use client"

import { useEffect, useState } from "react"
import { Button, Table, TableBody, TableCell, TableHead, TableRow, Typography, Box } from "@mui/material"
import Image from "next/image"
import axios from "axios"
import Link from "next/link"

export default function ProductTable() {
    const [products, setProducts] = useState([])
    const fetchProducts = async () => {
        try {
            const response = await axios.get("/api/products");
            setProducts(response.data)
        } catch (error) {
            console.error("errror", error)
        }
    }
    useEffect(() => {
        fetchProducts()
    }, [])
    console.log("products",products)
    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4">Products</Typography>
            <Link href="/products/create" >
                <Button variant="contained" sx={{ mb: 2 }}>Create Product</Button>
            </Link>
            <Table>
                <TableHead>
                    <TableRow>
                        {/* <TableCell>Images</TableCell> */}
                        <TableCell>Name</TableCell>
                        <TableCell>SKU</TableCell>
                        <TableCell>Price</TableCell>
                        <TableCell>Stock</TableCell>
                        <TableCell>Action</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {
                        products?.map(product => (
                            <TableRow key={product.id}>
                                {/* <TableCell>{product.images[0] && <Image src={product.images[0]} alt="product" width={50} height={50} />}</TableCell> */}
                                <TableCell>{product?.name}</TableCell>
                                <TableCell>{product?.sku}</TableCell>
                                <TableCell>{product?.price}</TableCell>
                                <TableCell>{product?.stock}</TableCell>
                            </TableRow>
                        ))
                    }
                </TableBody>
            </Table>
        </Box>
    )
}