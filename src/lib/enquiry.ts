import { serviceOptions } from "@/content/services";

/** Shared by the browser and the server, so both apply the same rules. */

export const enquiryFields = [
  "name",
  "phone",
  "email",
  "service",
  "postcode",
  "description",
] as const;

export type EnquiryField = (typeof enquiryFields)[number];
export type Enquiry = Record<EnquiryField, string>;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export type EnquiryState = {
  status: "idle" | "invalid" | "sent" | "not-configured" | "failed";
  errors: EnquiryErrors;
  values: Partial<Enquiry>;
};

export const initialEnquiryState: EnquiryState = {
  status: "idle",
  errors: {},
  values: {},
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const UK_PHONE = /^(?:\+44|0044|0)\d{9,10}$/;
const UK_POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}$/i;

const validators: Record<EnquiryField, (value: string) => string | undefined> = {
  name: (v) => {
    if (v.length < 2) return "Please enter your full name.";
    if (v.length > 100) return "Please keep your name under 100 characters.";
  },
  phone: (v) => {
    if (!v) return "Please enter a phone number.";
    if (!UK_PHONE.test(v.replace(/[\s()-]/g, "").replace(/^\+440/, "+44")))
      return "Please enter a UK phone number, for example 07700 900123.";
  },
  email: (v) => {
    if (!v) return "Please enter your email address.";
    if (v.length > 200 || !EMAIL.test(v))
      return "Please check the email address, for example name@example.com.";
  },
  service: (v) => {
    if (!serviceOptions.some((option) => option.value === v))
      return "Please choose a service.";
  },
  postcode: (v) => {
    if (!v) return "Please enter the postcode of the garden.";
    if (!UK_POSTCODE.test(v))
      return "Please enter a full UK postcode, for example MK3 7DP.";
  },
  description: (v) => {
    if (v.length < 10) return "Please add a sentence or two about the project.";
    if (v.length > 3000) return "Please keep this under 3,000 characters.";
  },
};

export function readEnquiry(formData: FormData): Enquiry {
  const read = (field: EnquiryField) => {
    const value = formData.get(field);
    return typeof value === "string" ? value.trim() : "";
  };
  return {
    name: read("name"),
    phone: read("phone"),
    email: read("email"),
    service: read("service"),
    postcode: read("postcode").toUpperCase(),
    description: read("description"),
  };
}

export function validateEnquiry(enquiry: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  for (const field of enquiryFields) {
    const error = validators[field](enquiry[field]);
    if (error) errors[field] = error;
  }
  return errors;
}

export function serviceLabel(value: string) {
  return serviceOptions.find((option) => option.value === value)?.label ?? value;
}
