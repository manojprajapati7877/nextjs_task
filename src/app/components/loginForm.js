import { Alert, Button, TextField, Typography, Box } from '@mui/material'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { loginSchema } from '../lib/utils'

const LoginForm = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const router = useRouter()
    const handleSubmit = async (e) => {
        e.preventDefault()
        const validation = loginSchema.safeParse({ email, password })
        if (!validation.success) {
            const messages = validation.error?.errors
                ?.map(err => err.message)
                .join(", ") || "Validation failed"
            setError(messages)
            return
        }
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/josn' },
            body: JSON.stringify({ email, password })
        })
        if (res.ok) {
            router.push("/products")
        }
        else {
            setError("Invaild Credentials")
        }
    }
    return (
        <Box component="form" onSubmit={handleSubmit}>
            <Typography>Admin Login</Typography>
            {error && <Alert severity='error'>{error}</Alert>}
            <TextField label="Email" valule={email} onChange={e => setEmail(e.target.value)} margin='normal'></TextField>
            <TextField label="Password" type='password' value={password} onChange={e => setPassword(e.target.value)} margin='normal'></TextField>
            <Button type='submit' variant='contained'>Login</Button>
        </Box>
    )
}
export default LoginForm