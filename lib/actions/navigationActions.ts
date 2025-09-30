"use server";
import { redirect } from "next/navigation";

export async function goToLogin() {
  redirect("/login");
}
