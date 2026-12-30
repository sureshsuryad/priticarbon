"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import type { z } from "zod";
import { PROJECT_CATEGORY_LABELS, SUPPLIER_CREDIT_STATUS_LABELS } from "@/lib/constants";
import { supplierEnquirySchema } from "@/lib/validation/enquiries";
import { Field, Input, Select, Textarea, toOptions } from "../ui/field";
import { a11y, ContactFields, err } from "./contact-fields";
import { FileUploader, FormCard, FormFooter, FormSection, SuccessPanel, focusFirstError, useEnquirySubmit } from "./form-kit";

type In = z.input<typeof supplierEnquirySchema>;
type Out = z.output<typeof supplierEnquirySchema>;

export function SupplierEnquiryForm() {
  const form = useForm<In, unknown, Out>({ shouldFocusError: false, resolver: zodResolver(supplierEnquirySchema), defaultValues: { website: "", askingPriceCurrency: "USD" } });
  const { reference, formError, submit } = useEnquirySubmit(form, "/api/suppliers");
  const [files, setFiles] = useState<File[]>([]);
  const { register, control } = form;
  const status = useWatch({ control, name: "creditStatus" });
  const issued = status === "issued_available" || status === "issued_partially_sold";

  return (
    <FormCard title="Submit your project or credits" intro="Your submission is reviewed privately. Nothing is published without review and your written permission.">
      {reference ? (
        <SuccessPanel reference={reference} />
      ) : (
        <form noValidate onSubmit={form.handleSubmit((v) => submit(v, files), focusFirstError)} className="space-y-6">
          <FormSection title="Contact details">
            <ContactFields form={form} />
            <Field id="organisation" label="Supplier or project developer name" required error={err(form, "organisation")}>
              <Input autoComplete="organization" {...a11y(form, "organisation")} {...register("organisation")} />
            </Field>
          </FormSection>
          <FormSection title="Project and credits">
            <Field id="projectType" label="Project type" required error={err(form, "projectType")}>
              <Select options={toOptions(PROJECT_CATEGORY_LABELS)} {...a11y(form, "projectType")} {...register("projectType")} />
            </Field>
            <Field id="projectLocation" label="Project location" required error={err(form, "projectLocation")}>
              <Input {...a11y(form, "projectLocation")} {...register("projectLocation")} />
            </Field>
            <Field id="registry" label="Registry or programme" error={err(form, "registry")}>
              <Input {...a11y(form, "registry")} {...register("registry")} />
            </Field>
            <Field id="registryProjectId" label="Project ID" error={err(form, "registryProjectId")} hint="The ID in the registry, if available.">
              <Input {...a11y(form, "registryProjectId")} {...register("registryProjectId")} />
            </Field>
            <Field id="creditStatus" label="Credit status" required error={err(form, "creditStatus")}>
              <Select options={toOptions(SUPPLIER_CREDIT_STATUS_LABELS)} {...a11y(form, "creditStatus")} {...register("creditStatus")} />
            </Field>
            <Field id="vintage" label="Vintage" error={err(form, "vintage")} hint="Year(s) the reductions took place.">
              <Input {...a11y(form, "vintage")} {...register("vintage")} />
            </Field>
            {issued && (
              <Field id="availableQuantity" label="Available issued quantity (tCO₂e)" error={err(form, "availableQuantity")} hint="Issued credits only. Please leave out estimated future credits.">
                <Input type="number" inputMode="numeric" min={1} {...a11y(form, "availableQuantity")} {...register("availableQuantity")} />
              </Field>
            )}
            <div className="grid grid-cols-[1fr_6.5rem] items-end gap-3">
              <Field id="askingPrice" label="Asking price per tonne" error={err(form, "askingPrice")}>
                <Input type="number" inputMode="decimal" min={0} step="0.01" {...a11y(form, "askingPrice")} {...register("askingPrice")} />
              </Field>
              <Field id="askingPriceCurrency" label="Currency" required>
                <select id="askingPriceCurrency" className="block w-full min-h-12 rounded-lg border border-[#7f9388] bg-white px-3 py-2.5 text-base" {...register("askingPriceCurrency")}>
                  <option>USD</option>
                  <option>INR</option>
                  <option>EUR</option>
                </select>
              </Field>
            </div>
            <Field id="message" label="Additional information" error={err(form, "message")} className="sm:col-span-2">
              <Textarea rows={3} {...a11y(form, "message")} {...register("message")} />
            </Field>
            <FileUploader files={files} onChange={setFiles} />
          </FormSection>
          <FormFooter
            form={form}
            formError={formError}
            submitLabel="Submit for review"
            disclaimer="Information you submit is kept private and reviewed by our team. We do not display supplier details publicly without review and your explicit permission, and reviewing a submission does not mean we have verified the credits."
          />
        </form>
      )}
    </FormCard>
  );
}
