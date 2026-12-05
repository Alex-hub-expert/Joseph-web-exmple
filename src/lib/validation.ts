export const PROJECT_TYPES = [
  "E-commerce Storefront",
  "Business Website",
  "Interactive 3D / Web Experience",
  "Brand Storytelling & Creative Production",
  "Digital Growth Strategy",
  "Teaching / Workshop Inquiry",
] as const;

export type ProjectTypeOption = (typeof PROJECT_TYPES)[number];

export interface ContactInquiryInput {
  name: string;
  email: string;
  business: string;
  projectType: string;
  description: string;
  budget?: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactInquiryInput, string>>;
  normalized: ContactInquiryInput;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(input: Partial<ContactInquiryInput>): ContactValidationResult {
  const normalized: ContactInquiryInput = {
    name: String(input.name ?? "").trim(),
    email: String(input.email ?? "").trim(),
    business: String(input.business ?? "").trim(),
    projectType: String(input.projectType ?? "").trim(),
    description: String(input.description ?? "").trim(),
    budget: String(input.budget ?? "").trim(),
  };

  const errors: Partial<Record<keyof ContactInquiryInput, string>> = {};

  if (normalized.name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  } else if (normalized.name.length > 120) {
    errors.name = "Name must be under 120 characters.";
  }

  if (!normalized.email) {
    errors.email = "Please enter a contact email address.";
  } else if (!EMAIL_PATTERN.test(normalized.email) || normalized.email.length > 180) {
    errors.email = "Please provide a valid email address.";
  }

  if (normalized.business.length < 2) {
    errors.business = "Please share your business, brand, or project name.";
  } else if (normalized.business.length > 140) {
    errors.business = "Business or brand name must be under 140 characters.";
  }

  if (!normalized.projectType) {
    errors.projectType = "Select the primary focus of your project.";
  }

  if (normalized.description.length < 20) {
    errors.description = "Please describe your goals or challenge in at least 20 characters.";
  } else if (normalized.description.length > 4000) {
    errors.description = "Description must be under 4000 characters.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    normalized,
  };
}

export function validateStrategizePrompt(
  prompt: unknown,
  focusArea: unknown
): { valid: boolean; error?: string; sanitizedPrompt: string; sanitizedFocus: string } {
  const sanitizedPrompt = String(prompt ?? "").trim();
  const sanitizedFocus = String(focusArea ?? "E-commerce & Digital Architecture").trim();

  if (sanitizedPrompt.length < 15) {
    return {
      valid: false,
      error: "Please describe your business challenge or project goal in at least 15 characters.",
      sanitizedPrompt,
      sanitizedFocus,
    };
  }

  if (sanitizedPrompt.length > 2500) {
    return {
      valid: false,
      error: "Please keep your brief under 2500 characters.",
      sanitizedPrompt,
      sanitizedFocus,
    };
  }

  return {
    valid: true,
    sanitizedPrompt,
    sanitizedFocus,
  };
}

export function formatProjectBrief(input: ContactInquiryInput, receiptId: string): string {
  const lines = [
    `CALISTUS SMART HUB — PROJECT BRIEF (${receiptId})`,
    `------------------------------------------------`,
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    `Business / Brand: ${input.business}`,
    `Project Focus: ${input.projectType}`,
    `Budget Range: ${input.budget ? input.budget : "Not specified"}`,
    ``,
    `Project Description:`,
    input.description,
  ];
  return lines.join("\n");
}

export function isSafePublicWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return false;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "::1" ||
      host === "0.0.0.0" ||
      host === "169.254.169.254" ||
      host.startsWith("10.") ||
      host.startsWith("192.168.") ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      host.endsWith(".local") ||
      host.endsWith(".internal")
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}
