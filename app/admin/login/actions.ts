"use server";

import { redirect } from "next/navigation";
import { verifyAdminCredentials } from "@/lib/auth/admins";
import { createSession, destroySession } from "@/lib/auth/session";

export type LoginState = { error?: string } | undefined;

export async function login(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!(await verifyAdminCredentials(username, password))) {
    return { error: "Incorrect username or password." };
  }

  await createSession();
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}
