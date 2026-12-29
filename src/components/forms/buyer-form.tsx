"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { BUYER_INTENDED_USE_LABELS, PROJECT_CATEGORY_LABELS } from "@/lib/constants";
import { buyerEnquirySchema } from "@/lib/validation/enquiries";
import { Field, Input, Select, Textarea, toOptions } from "../ui/field";
import { a11y, ContactFields, err } from "./contact-fields";
import { FormCard, FormFooter, FormSection, SuccessPanel, focusFirstError, useEnquirySubmit } from "./form-kit";

type In = z.input<typeof buyerEnquirySchema>;
type Out = z.output<typeof buyerEnquirySchema>;

export function BuyerEnquiryForm() {
  const form = useForm<In, unknown, Out>({
    shouldFocusError: false,
    resolver: zodResolver(buyerEnquirySchema),
    defaultValues: { website: "", country: "India", projectCategories: [] },
  });
  const { reference, formError, submit } = useEnquirySubmit(form, "/api/buyers");
  const { register } = form;

  return (
    <FormCard title="Share your credit requirements" intro="The more specific you are, the better we can search for suitable supply.">
      {reference ? (
        <SuccessPanel reference={reference} />
      ) : (
        <form noValidate onSubmit={form.handleSubmit((v) => submit(v), focusFirstError)} className="space-y-6">
          <FormSection title="Contact details">
            <ContactFields form={form} />
            <Field id="organisation" label="Buyer organisation" required error={err(form, "organisation")}>
              <Input autoComplete="organization" {...a11y(form, "organisation")} {...register("organisation")} />
            </Field>
            <Field id="country" label="Country" required error={err(form, "country")}>
              <Input {...a11y(form, "country")} {...register("country")} />
            </Field>
          </FormSection>
          <FormSection title="Requirement">
            <Field id="intendedUse" label="Intended use" required error={err(form, "intendedUse")}>
              <Select options={toOptions(BUYER_INTENDED_USE_LABELS)} {...a11y(form, "intendedUse")} {...register("intendedUse")} />
            </Field>
            <Field id="requiredVolume" label="Required volume (tCO₂e)" required error={err(form, "requiredVolume")}>
              <Input type="number" inputMode="numeric" min={1} {...a11y(form, "requiredVolume")} {...register("requiredVolume")} />
            </Field>
            <Field id="preferredStandard" label="Preferred credit programme or standard" error={err(form, "preferredStandard")} hint="e.g. CCTS offset mechanism, Verra VCS, Gold Standard, no preference.">
              <Input {...a11y(form, "preferredStandard")} {...register("preferredStandard")} />
            </Field>
            <Field id="vintagePreference" label="Vintage preference" error={err(form, "vintagePreference")} hint="e.g. 2022 or later">
              <Input {...a11y(form, "vintagePreference")} {...register("vintagePreference")} />
            </Field>
            <fieldset className="sm:col-span-2">
              <legend className="text-sm font-semibold text-ink">
                Project categories of interest <span className="font-normal text-muted">(optional)</span>
              </legend>
              <div className="mt-2 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {toOptions(PROJECT_CATEGORY_LABELS).map((o) => (
                  <label key={o.value} className="flex items-center min-h-11 gap-3 rounded-lg border border-[#7f9388] px-4 py-2 text-sm has-checked:border-secondary has-checked:bg-sage-soft">
                    <input type="checkbox" value={o.value} className="size-5 accent-secondary" {...register("projectCategories")} />
                    {o.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <Field id="deliveryPreference" label="Delivery preference" error={err(form, "deliveryPreference")} hint="Timing, registry account, retirement on your behalf, etc.">
              <Input {...a11y(form, "deliveryPreference")} {...register("deliveryPreference")} />
            </Field>
            <Field id="budgetRange" label="Budget range" error={err(form, "budgetRange")} hint="e.g. per tonne or total; currency.">
              <Input {...a11y(form, "budgetRange")} {...register("budgetRange")} />
            </Field>
            <Field id="message" label="Additional information" error={err(form, "message")} className="sm:col-span-2">
              <Textarea rows={3} {...a11y(form, "message")} {...register("message")} />
            </Field>
          </FormSection>
          <FormFooter
            form={form}
            formError={formError}
            submitLabel="Submit requirement"
            disclaimer="Priti Carbon does not hold an inventory of credits. We use your requirement to look for potential supply and will tell you honestly if we cannot find a suitable match."
          />
        </form>
      )}
    </FormCard>
  );
}
