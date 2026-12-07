"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { LEADS_COOKIE, passwordToken, sameSecret } from "@/lib/leads";

export async function unlock(formData: FormData) {
  const given = String(formData.get("password") ?? "");
  const pw = process.env.LEADS_PASSWORD;
  if (!pw || !given || !sameSecret(given, pw)) redirect("/leads?wrong=1");

  const store = await cookies();
  store.set(LEADS_COOKIE, passwordToken()!, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/leads",
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect("/leads");
}

export async function lock() {
  const store = await cookies();
  store.delete({ name: LEADS_COOKIE, path: "/leads" });
  redirect("/leads");
}
