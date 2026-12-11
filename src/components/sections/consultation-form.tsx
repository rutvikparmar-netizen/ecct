"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { submitConsultation } from "@/app/actions/consultation";
import {
  consultationSchema,
  type ConsultationInput,
} from "@/lib/consultation-schema";
import { otherCountries, priorityCountries } from "@/lib/countries";
import { consult } from "@/lib/content/home";
import { cn } from "@/lib/utils";

const fieldClass =
  "block h-12 w-full rounded-xl border border-brand-800/15 bg-brand-100/60 px-4 text-base text-brand-800 outline-none transition-colors placeholder:text-brand-muted/70 hover:border-brand-400 hover:bg-white focus:border-brand-600 focus:bg-white focus:ring-3 focus:ring-brand-400/30 aria-invalid:border-destructive";

function Step({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="border-brand-800/10 border-t pt-7 first:border-t-0 first:pt-0">
      <legend className="text-brand-800 float-left mb-5 flex w-full items-center gap-3 text-lg font-semibold">
        <span className="bg-brand-600 grid size-9 shrink-0 place-items-center rounded-full text-sm text-white tabular-nums">
          {String(n).padStart(2, "0")}
        </span>
        {title}
      </legend>
      <div className="clear-left space-y-5">{children}</div>
    </fieldset>
  );
}

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-brand-800 block text-sm font-medium">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-brand-muted mt-0.5 text-[13px]">
          {hint}
        </p>
      )}
      <div className="mt-1.5">{children}</div>
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-destructive mt-1.5 text-sm"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export function ConsultationForm() {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationInput>({
    resolver: zodResolver(consultationSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      country: "United States",
      state: "",
      city: "",
      message: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    const result = await submitConsultation(values);
    if (result.ok) {
      setStatus("sent");
      return;
    }
    setStatus("error");
    for (const [key, message] of Object.entries(result.fieldErrors ?? {})) {
      setError(key as keyof ConsultationInput, { message });
    }
  });

  if (status === "sent") {
    return (
      <div
        role="status"
        className="text-brand-800 rounded-3xl bg-white p-8 lg:p-10"
      >
        <CheckCircle2 className="text-brand-600 size-8" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-bold tracking-[-0.02em]">
          Thank you for scheduling a meeting.
        </h3>
        <p className="mt-3 leading-relaxed">
          Our team will contact you by email or WhatsApp.
        </p>
      </div>
    );
  }

  const describedBy = (id: keyof ConsultationInput, hint = false) =>
    cn(hint && `${id}-hint`, errors[id] && `${id}-error`) || undefined;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-7 rounded-[2rem] bg-white p-6 shadow-[0_30px_70px_-40px_rgb(91_45_116/0.45)] sm:p-8 lg:p-10"
    >
      <Step n={1} title="Your details">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="name" label="Full Name" error={errors.name?.message}>
            <input
              id="name"
              autoComplete="name"
              aria-invalid={!!errors.name}
              aria-describedby={describedBy("name")}
              className={fieldClass}
              {...register("name")}
            />
          </Field>
          <Field id="email" label="Email" error={errors.email?.message}>
            <input
              id="email"
              type="email"
              autoComplete="email"
              aria-invalid={!!errors.email}
              aria-describedby={describedBy("email")}
              className={fieldClass}
              {...register("email")}
            />
          </Field>
        </div>

        <div>
          <Field
            id="phone"
            label="Mobile Number (WhatsApp preferred for quick communication)"
            error={errors.phone?.message}
          >
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+1 555 000 0000"
              aria-invalid={!!errors.phone}
              aria-describedby={describedBy("phone")}
              className={fieldClass}
              {...register("phone")}
            />
          </Field>
        </div>
      </Step>

      <Step n={2} title="Your location">
        <div className="grid gap-5 sm:grid-cols-3">
          <Field id="country" label="Country" error={errors.country?.message}>
            <select
              id="country"
              autoComplete="country-name"
              aria-invalid={!!errors.country}
              aria-describedby={describedBy("country")}
              className={cn(fieldClass, "cursor-pointer")}
              {...register("country")}
            >
              {priorityCountries.map((c) => (
                <option key={c}>{c}</option>
              ))}
              <option disabled>â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€</option>
              {otherCountries.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
          <Field id="state" label="State" error={errors.state?.message}>
            <input
              id="state"
              autoComplete="address-level1"
              aria-invalid={!!errors.state}
              aria-describedby={describedBy("state")}
              className={fieldClass}
              {...register("state")}
            />
          </Field>
          <Field id="city" label="City" error={errors.city?.message}>
            <input
              id="city"
              autoComplete="address-level2"
              aria-invalid={!!errors.city}
              aria-describedby={describedBy("city")}
              className={fieldClass}
              {...register("city")}
            />
          </Field>
        </div>
      </Step>

      <Step n={3} title="Your message">
        <Field id="message" label="Message" error={errors.message?.message}>
          <textarea
            id="message"
            rows={5}
            aria-invalid={!!errors.message}
            aria-describedby={describedBy("message")}
            className={cn(fieldClass, "h-auto py-3 leading-relaxed")}
            {...register("message")}
          />
        </Field>
      </Step>

      {status === "error" && Object.keys(errors).length === 0 && (
        <p role="alert" className="text-destructive text-sm">
          Something went wrong sending your request. Please try again, or email
          us directly.
        </p>
      )}

      <div className="border-brand-800/10 flex flex-col gap-4 border-t pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-brand-muted text-sm leading-relaxed sm:max-w-[16rem]">
          Our team will contact you by email or WhatsApp.
        </p>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-12 w-full shrink-0 cursor-pointer rounded-full px-8 text-base sm:w-auto"
        >
          {isSubmitting && (
            <Loader2 className="animate-spin" aria-hidden="true" />
          )}
          {isSubmitting ? "Sendingâ€¦" : consult.submit}
        </Button>
      </div>
    </form>
  );
}
