"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { COMPANY_SIZES, CORPORATE_REQUIREMENT_LABELS } from "@/lib/constants";
import { corporateEnquirySchema } from "@/lib/validation/enquiries";
import { Field, Input, Select, Textarea, toOptions } from "../ui/field";
import { a11y, ContactFields, err } from "./contact-fields";
import { FormCard, FormFooter, FormSection, SuccessPanel, focusFirstError, useEnquirySubmit } from "./form-kit";

type In = z.input<typeof corporateEnquirySchema>;
type Out = z.output<typeof corporateEnquirySchema>;

export function CorporateEnquiryForm() {
  const form = useForm<In, unknown, Out>({ shouldFocusError: false, resolver: zodResolver(corporateEnquirySchema), defaultValues: { website: "", country: "India" } });
  const { reference, formError, submit } = useEnquirySubmit(form, "/api/enquiries");
  const { register } = form;

  return (
    <FormCard title="Discuss your carbon requirements" intro="Tell us about your organisation and what you would like to explore. We usually reply within a few working days.">
      {reference ? (
        <SuccessPanel reference={reference} />
      ) : (
        <form noValidate onSubmit={form.handleSubmit((v) => submit({ ...v, kind: "corporate" }), focusFirstError)} className="space-y-6">
          <FormSection title="Your details">
            <ContactFields form={form} />
          </FormSection>
          <FormSection title="Your organisation">
            <Field id="organisation" label="Company name" required error={err(form, "organisation")}>
              <Input autoComplete="organization" {...a11y(form, "organisation")} {...register("organisation")} />
            </Field>
            <Field id="industry" label="Industry" required error={err(form, "industry")}>
              <Input placeholder="e.g. Cement, textiles, IT services" {...a11y(form, "industry")} {...register("industry")} />
            </Field>
            <Field id="country" label="Country" required error={err(form, "country")}>
              <Input autoComplete="country-name" {...a11y(form, "country")} {...register("country")} />
            </Field>
            <Field id="companySize" label="Approximate company size" required error={err(form, "companySize")}>
              <Select options={COMPANY_SIZES.map((s) => ({ value: s, label: `${s} employees` }))} {...a11y(form, "companySize")} {...register("companySize")} />
            </Field>
          </FormSection>
          <FormSection title="Your requirement">
            <Field id="requirement" label="Main requirement" required error={err(form, "requirement")} className="sm:col-span-2">
              <Select options={toOptions(CORPORATE_REQUIREMENT_LABELS)} {...a11y(form, "requirement")} {...register("requirement")} />
            </Field>
            <Field id="message" label="Additional information" error={err(form, "message")} className="sm:col-span-2" hint="Timelines, reporting frameworks you follow, or anything else that would help us prepare.">
              <Textarea {...a11y(form, "message")} {...register("message")} />
            </Field>
          </FormSection>
          <FormFooter form={form} formError={formError} submitLabel="Submit enquiry" />
        </form>
      )}
    </FormCard>
  );
}
