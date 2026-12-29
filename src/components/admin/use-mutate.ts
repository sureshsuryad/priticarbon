"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "../ui/toast";

export type FieldErrors = Record<string, string[]>;

/** Call an admin API route, show a toast, and refresh the server-rendered page. */
export function useMutate() {
  const router = useRouter();
  const toast = useToast();
  const [pending, setPending] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  async function mutate(url: string, method: "POST" | "PATCH" | "PUT" | "DELETE", body?: unknown, success = "Saved") {
    setPending(true);
    setFieldErrors({});
    try {
      const res = await fetch(url, {
        method,
        headers: body ? { "Content-Type": "application/json" } : undefined,
        body: body ? JSON.stringify(body) : undefined,
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; fieldErrors?: FieldErrors; id?: string };
      if (res.status === 401) {
        router.push("/admin/login");
        return null;
      }
      if (!res.ok) {
        setFieldErrors(data.fieldErrors ?? {});
        toast("error", data.error ?? "Something went wrong.");
        return null;
      }
      toast("success", success);
      router.refresh();
      return data;
    } catch {
      toast("error", "Network error. Please try again.");
      return null;
    } finally {
      setPending(false);
    }
  }

  return { mutate, pending, fieldErrors };
}
