"use server";

import axios from "axios";
import { setSession, deleteSession } from "../_lib/session";
import { redirect } from "next/navigation";

export async function loginAction(formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");

  try {
    const res = await axios.get("http://localhost:3001/users");
    const users = res.data;

    const user = users.find(
      (u: any) => u.email === email && u.password === password
    );

    if (!user) {
      throw new Error("Invalid credentials");
    }

    await setSession(user);
  } catch (error: any) {
    console.error("Login Error:", error.message);
    throw error;
  }

  redirect("/contact");
}

export async function logoutAction() {
  await deleteSession();
  redirect("/login");
}
