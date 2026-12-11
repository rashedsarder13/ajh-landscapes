"use client";

import { ChevronDown, CircleCheck, Phone } from "lucide-react";
import {
  type FormEvent,
  type ReactNode,
  type Ref,
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
} from "react";

import { submitEnquiry } from "@/app/actions";
import { buttonClasses } from "@/components/button-link";
import { SELECT_SERVICE_EVENT } from "@/components/enquire-link";
import { business } from "@/content/business";
import { serviceOptions } from "@/content/services";
import {
  type Enquiry,
  type EnquiryErrors,
  type EnquiryField,
  enquiryFields,
  initialEnquiryState,
  readEnquiry,
  serviceLabel,
  validateEnquiry,
} from "@/lib/enquiry";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitEnquiry,
    initialEnquiryState,
  );
  // null = nothing checked in the browser yet, so show what the server said.
  const [clientErrors, setClientErrors] = useState<EnquiryErrors | null>(null);
  const errors = clientErrors ?? state.errors;

  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const selectService = (event: Event) => {
      const field = formRef.current?.elements.namedItem("service");
      if (field instanceof HTMLSelectElement) {
        field.value = (event as CustomEvent<string>).detail;
        setClientErrors(
          (current) => current && { ...current, service: undefined },
        );
      }
    };
    window.addEventListener(SELECT_SERVICE_EVENT, selectService);
    return () =>
      window.removeEventListener(SELECT_SERVICE_EVENT, selectService);
  }, []);

  useEffect(() => {
    if (state.status !== "idle" && state.status !== "invalid") {
      statusRef.current?.focus({ preventScroll: true });
      statusRef.current?.scrollIntoView({ block: "center" });
    }
  }, [state]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const found = validateEnquiry(readEnquiry(formData));
    setClientErrors(found);

    const firstInvalid = enquiryFields.find((field) => found[field]);
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }
    startTransition(() => formAction(formData));
  };

  /** Re-check a field once it has been flagged, so fixes clear straight away. */
  const recheck = (event: FormEvent<HTMLFormElement>) => {
    const field = (event.target as HTMLInputElement).name as EnquiryField;
    if (!errors[field]) return;
    const found = validateEnquiry(
      readEnquiry(new FormData(event.currentTarget)),
    );
    setClientErrors({ ...errors, [field]: found[field] });
  };

  if (state.status === "sent") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="py-10 outline-none"
      >
        <CircleCheck className="size-10 text-forest-700" aria-hidden="true" />
        <h3 className="mt-5 text-4xl leading-tight text-forest-900">
          Thank you, your request has been sent
        </h3>
        <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-charcoal-soft">
          If you’d like to talk sooner, call{" "}
          <a
            href={business.phone.href}
            className="font-medium text-forest-800 underline underline-offset-4"
          >
            {business.phone.display}
          </a>
          .
        </p>
      </div>
    );
  }

  const describe = (field: EnquiryField) => ({
    id: `enquiry-${field}`,
    name: field,
    required: true,
    defaultValue: state.values[field] ?? "",
    "aria-invalid": errors[field] ? (true as const) : undefined,
    "aria-describedby": errors[field] ? `enquiry-${field}-error` : undefined,
  });

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={handleSubmit}
      onInput={recheck}
      noValidate
      aria-label="Request a free quote"
    >
      {(state.status === "not-configured" || state.status === "failed") && (
        <UndeliveredNotice
          ref={statusRef}
          reason={state.status}
          values={state.values}
        />
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field field="name" label="Full name" error={errors.name}>
          <input
            {...describe("name")}
            type="text"
            autoComplete="name"
            className={control}
          />
        </Field>
        <Field field="phone" label="Phone number" error={errors.phone}>
          <input
            {...describe("phone")}
            type="tel"
            autoComplete="tel"
            className={control}
          />
        </Field>
        <Field field="email" label="Email address" error={errors.email} wide>
          <input
            {...describe("email")}
            type="email"
            autoComplete="email"
            className={control}
          />
        </Field>
        <Field field="service" label="Service required" error={errors.service}>
          <span className="relative block">
            <select
              {...describe("service")}
              className={`${control} appearance-none pr-11`}
            >
              <option value="" disabled>
                Choose a service
              </option>
              {serviceOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2"
              aria-hidden="true"
            />
          </span>
        </Field>
        <Field field="postcode" label="Postcode" error={errors.postcode}>
          <input
            {...describe("postcode")}
            type="text"
            autoComplete="postal-code"
            autoCapitalize="characters"
            className={`${control} uppercase`}
          />
        </Field>
        <Field
          field="description"
          label="Project description"
          hint="Rough size, what’s there now and what you’d like instead."
          error={errors.description}
          wide
        >
          <textarea
            {...describe("description")}
            rows={5}
            maxLength={3000}
            className={`${control} resize-y`}
          />
        </Field>
      </div>

      {/* Spam trap. Hidden from people and assistive technology. */}
      <div aria-hidden="true" className="hidden">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        aria-disabled={pending}
        className={buttonClasses(
          "forest",
          "mt-8 w-full text-lg aria-disabled:opacity-70",
        )}
      >
        {pending ? "Sending your request…" : "Request My Free Quote"}
      </button>
      <p className="mt-4 text-charcoal-soft">
        Your details are only used to respond to your enquiry.
      </p>
    </form>
  );
}

const control =
  "block min-h-13 w-full rounded-[3px] border border-charcoal/45 bg-white px-4 py-3 text-base text-charcoal transition-colors hover:border-charcoal/70 focus:border-forest-800 focus:outline-2 focus:outline-offset-0 focus:outline-forest-800 aria-invalid:border-error aria-invalid:outline-error";

function Field({
  field,
  label,
  hint,
  error,
  wide,
  children,
}: {
  field: EnquiryField;
  label: string;
  hint?: string;
  error?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={`enquiry-${field}`} className="mb-2 block font-medium">
        {label}
        {hint && (
          <span className="block font-normal text-charcoal-soft">{hint}</span>
        )}
      </label>
      {children}
      {error && (
        <p id={`enquiry-${field}-error`} className="mt-2 text-error">
          {error}
        </p>
      )}
    </div>
  );
}

/** Says plainly that nothing was delivered, and offers ways that do work. */
function UndeliveredNotice({
  ref,
  reason,
  values,
}: {
  ref: Ref<HTMLDivElement>;
  reason: "not-configured" | "failed";
  values: Partial<Enquiry>;
}) {
  const text = [
    `Hi, I'd like a quote for: ${serviceLabel(values.service ?? "")}`,
    `Name: ${values.name ?? ""}`,
    `Postcode: ${values.postcode ?? ""}`,
    values.description ?? "",
  ].join("\n");

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="alert"
      className="mb-8 scroll-mt-28 rounded-[3px] border border-error/40 bg-white p-5 outline-none"
    >
      <p className="font-medium">Your request has not been sent.</p>
      <p className="mt-1 leading-relaxed text-charcoal-soft">
        {reason === "not-configured"
          ? "Online requests aren’t connected yet. Please call or text instead. Everything you typed is still below."
          : "Something went wrong on our side. Please try again, or call or text. Everything you typed is still below."}
      </p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <a href={business.phone.href} className={buttonClasses("forest")}>
          <Phone className="size-4" aria-hidden="true" />
          Call {business.phone.display}
        </a>
        <a
          href={`sms:${business.phone.e164}?&body=${encodeURIComponent(text)}`}
          className={buttonClasses("outlineDark")}
        >
          Text these details
        </a>
      </div>
    </div>
  );
}
