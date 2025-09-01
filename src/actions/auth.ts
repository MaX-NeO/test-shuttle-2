"use server"

import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { loginSchema, registerSchema } from "@/schemas"
import { z } from "zod"

export async function loginAction(data: z.infer<typeof loginSchema>) {
  const validatedFields = loginSchema.safeParse(data)
  
  if (!validatedFields.success) {
    return { error: "Invalid fields" }
  }

  try {
    const result = await auth.api.signInEmail({
      body: {
        email: validatedFields.data.email,
        password: validatedFields.data.password,
      }
    })

    if (result.error) {
      console.error("Login error:", result.error)
      return { error: result.error.message || "Invalid email or password" }
    }

    return { success: true }
  } catch (error) {
    console.error("Login catch error:", error)
    return { error: "An error occurred during login" }
  }
}

export async function registerAction(data: z.infer<typeof registerSchema>) {
  const validatedFields = registerSchema.safeParse(data)
  
  if (!validatedFields.success) {
    return { error: "Invalid fields" }
  }

  try {
    const result = await auth.api.signUpEmail({
      body: {
        email: validatedFields.data.email,
        password: validatedFields.data.password,
        name: validatedFields.data.name,
      }
    })

    if (result.error) {
      console.error("Registration error:", result.error)
      return { error: result.error.message || "Registration failed" }
    }

    return { success: true }
  } catch (error) {
    console.error("Registration catch error:", error)
    return { error: "An error occurred during registration" }
  }
}

export async function logoutAction() {
  try {
    await auth.api.signOut()
  } catch (error) {
    console.error("Logout error:", error)
  }
  redirect("/")
}

export async function getSession() {
  try {
    const session = await auth.api.getSession({
      headers: new Headers()
    })
    return session
  } catch (error) {
    console.error("Get session error:", error)
    return null
  }
}