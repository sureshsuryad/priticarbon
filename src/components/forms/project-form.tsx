"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { IMPLEMENTATION_STATUS_LABELS, LAND_OWNERSHIP_LABELS, PROJECT_CATEGORY_LABELS } from "@/lib/constants";
import { projectEnquirySchema } from "@/lib/validation/enquiries";
import { Field, Input, Select, Textarea, toOptions } from "../ui/field";
import { a11y, ContactFields, err } from "./contact-fields";
import { FileUploader, FormCard, FormFooter, FormSection, SuccessPanel, focusFirstError, useEnquirySubmit } from "./form-kit";

type In = z.input<typeof projectEnquirySchema>;
type Out = z.output<typeof projectEnquirySchema>;

export function ProjectEnquiryForm() {
  const form = useForm<In, unknown, Out>({ shouldFocusError: false, resolver: zodResolver(projectEnquirySchema), defaultValues: { website: "", country: "India" } });
  const { reference, formError, submit } = useEnquirySubmit(form, "/api/projects");
  const [files, setFiles] = useState<File[]>([]);
  const { register } = form;

  return (
    <FormCard title="Request a feasibility review" intro="Share what you know about your project. Incomplete information is fine at this stage.">
      {reference ? (
        <SuccessPanel reference={reference} />
      ) : (
        <form noValidate onSubmit={form.handleSubmit((v) => submit(v, files), focusFirstError)} className="space-y-6">
          <FormSection title="Contact details">
            <ContactFields form={form} />
            <Field id="organisation" label="Project owner or organisation" required error={err(form, "organisation")}>
              <Input autoComplete="organization" {...a11y(form, "organisation")} {...register("organisation")} />
            </Field>
          </FormSection>
          <FormSection title="About the project">
            <Field id="projectName" label="Project name" error={err(form, "projectName")}>
              <Input {...a11y(form, "projectName")} {...register("projectName")} />
            </Field>
            <Field id="category" label="Project category" required error={err(form, "category")}>
              <Select options={toOptions(PROJECT_CATEGORY_LABELS)} {...a11y(form, "category")} {...register("category")} />
            </Field>
            <Field id="location" label="Project location" required error={err(form, "location")} hint="Village / district / state, or coordinates.">
              <Input {...a11y(form, "location")} {...register("location")} />
            </Field>
            <Field id="country" label="Country" required error={err(form, "country")}>
              <Input {...a11y(form, "country")} {...register("country")} />
            </Field>
            <Field id="landOwnership" label="Land or facility ownership" required error={err(form, "landOwnership")}>
              <Select options={toOptions(LAND_OWNERSHIP_LABELS)} {...a11y(form, "landOwnership")} {...register("landOwnership")} />
            </Field>
            <Field id="implementationStatus" label="Implementation status" required error={err(form, "implementationStatus")}>
              <Select options={toOptions(IMPLEMENTATION_STATUS_LABELS)} {...a11y(form, "implementationStatus")} {...register("implementationStatus")} />
            </Field>
            <Field id="existingProgramme" label="Existing carbon programme or registry" error={err(form, "existingProgramme")} className="sm:col-span-2" hint="e.g. Indian offset mechanism, Verra VCS, Gold Standard. Leave blank if none.">
              <Input {...a11y(form, "existingProgramme")} {...register("existingProgramme")} />
            </Field>
            <Field id="estimatedAnnualReductions" label="Your estimate of annual reductions (tCO₂e)" error={err(form, "estimatedAnnualReductions")} className="sm:col-span-2" hint="A rough estimate only. It is not a verified figure.">
              <Input type="number" inputMode="numeric" min={1} {...a11y(form, "estimatedAnnualReductions")} {...register("estimatedAnnualReductions")} />
            </Field>
            <Field id="monitoringData" label="Existing monitoring data" error={err(form, "monitoringData")} className="sm:col-span-2" hint="What records exist today? e.g. meter readings, satellite imagery, fuel logs, survey data.">
              <Textarea rows={3} {...a11y(form, "monitoringData")} {...register("monitoringData")} />
            </Field>
            <Field id="message" label="Anything else we should know" error={err(form, "message")} className="sm:col-span-2">
              <Textarea rows={3} {...a11y(form, "message")} {...register("message")} />
            </Field>
            <FileUploader files={files} onChange={setFiles} />
          </FormSection>
          <FormFooter
            form={form}
            formError={formError}
            submitLabel="Submit project enquiry"
            disclaimer="Submitting an enquiry, or a preliminary screening by Priti Carbon, is not a confirmation of eligibility, registration or future credit issuance."
          />
        </form>
      )}
    </FormCard>
  );
}
