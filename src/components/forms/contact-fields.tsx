"use client";

import type { UseFormReturn } from "react-hook-form";
import { Field, Input } from "../ui/field";

/* eslint-disable @typescript-eslint/no-explicit-any */
export function err(form: UseFormReturn<any, unknown, unknown>, name: string): string | undefined {
  return form.formState.errors[name]?.message as string | undefined;
}

/** Props that connect an input to its label, hint and error message. */
export function a11y(form: UseFormReturn<any, unknown, unknown>, name: string) {
  const e = err(form, name);
  return { id: name, "aria-invalid": e ? true : undefined, "aria-describedby": e ? `${name}-error` : `${name}-hint` };
}

export function ContactFields({ form, emailLabel = "Work email" }: { form: UseFormReturn<any, unknown, unknown>; emailLabel?: string }) {
  const { register } = form;
  return (
    <>
      <Field id="name" label="Your name" required error={err(form, "name")}>
        <Input autoComplete="name" {...a11y(form, "name")} {...register("name")} />
      </Field>
      <Field id="email" label={emailLabel} required error={err(form, "email")}>
        <Input type="email" autoComplete="email" {...a11y(form, "email")} {...register("email")} />
      </Field>
      <Field id="phone" label="Phone" error={err(form, "phone")} hint="Include the country code, e.g. +91">
        <Input type="tel" autoComplete="tel" {...a11y(form, "phone")} {...register("phone")} />
      </Field>
    </>
  );
}
