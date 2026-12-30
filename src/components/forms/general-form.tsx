"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { generalEnquirySchema } from "@/lib/validation/enquiries";
import { Field, Input, Textarea } from "../ui/field";
import { a11y, ContactFields, err } from "./contact-fields";
import { FormCard, FormFooter, FormSection, SuccessPanel, focusFirstError, useEnquirySubmit } from "./form-kit";

type In = z.input<typeof generalEnquirySchema>;
type Out = z.output<typeof generalEnquirySchema>;

export function GeneralEnquiryForm() {
  const form = useForm<In, unknown, Out>({ shouldFocusError: false, resolver: zodResolver(generalEnquirySchema), defaultValues: { website: "" } });
  const { reference, formError, submit } = useEnquirySubmit(form, "/api/enquiries");
  const { register } = form;

  return (
    <FormCard title="Send us a message" intro="Ask a question, share a partnership idea or request a consultation.">
      {reference ? (
        <SuccessPanel reference={reference} />
      ) : (
        <form noValidate onSubmit={form.handleSubmit((v) => submit({ ...v, kind: "general" }), focusFirstError)} className="space-y-6">
          <FormSection title="Your details">
            <ContactFields form={form} emailLabel="Email" />
            <Field id="organisation" label="Organisation" error={err(form, "organisation")}>
              <Input autoComplete="organization" {...a11y(form, "organisation")} {...register("organisation")} />
            </Field>
          </FormSection>
          <FormSection title="Your message">
            <Field id="subject" label="Subject" required error={err(form, "subject")} className="sm:col-span-2">
              <Input {...a11y(form, "subject")} {...register("subject")} />
            </Field>
            <Field id="message" label="Message" required error={err(form, "message")} className="sm:col-span-2">
              <Textarea rows={6} {...a11y(form, "message")} {...register("message")} />
            </Field>
          </FormSection>
          <FormFooter form={form} formError={formError} submitLabel="Send message" />
        </form>
      )}
    </FormCard>
  );
}
