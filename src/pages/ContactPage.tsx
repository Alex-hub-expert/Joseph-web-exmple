import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowRight, Check, Copy, Loader2 } from "lucide-react";
import {
  PROJECT_TYPES,
  type ContactInquiryInput,
  validateContactForm,
} from "../lib/validation";
import StrategyStudioPanel from "../components/StrategyStudioPanel";

interface PublicConfig {
  contactDeliveryConfigured: boolean;
  publicEmail: string | null;
  publicLocation: string | null;
}

interface SubmissionResult {
  delivered: boolean;
  mode: string;
  receiptId: string;
  briefSummary: string;
  message: string;
  setupInstructions?: string;
}

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get("type");
  const validInitialType = PROJECT_TYPES.includes(initialType as (typeof PROJECT_TYPES)[number])
    ? (initialType as string)
    : PROJECT_TYPES[0];

  const [form, setForm] = useState<ContactInquiryInput>({
    name: "",
    email: "",
    business: "",
    projectType: validInitialType,
    description: "",
    budget: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactInquiryInput, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submission, setSubmission] = useState<SubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [config, setConfig] = useState<PublicConfig | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/config")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setConfig(data);
      })
      .catch(() => {
        // Silent optional config
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setSubmission(null);

    const check = validateContactForm(form);
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(check.normalized),
      });

      const data = await res.json();
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.message || "Could not process inquiry right now.");
        if (data.briefSummary) {
          setSubmission({
            delivered: false,
            mode: "error-fallback",
            receiptId: data.receiptId || "CSH-DRAFT",
            briefSummary: data.briefSummary,
            message: data.message,
          });
        }
      } else {
        setSubmission(data as SubmissionResult);
      }
    } catch {
      setServerError("Network error while submitting inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyBrief = async () => {
    if (!submission?.briefSummary) return;
    try {
      await navigator.clipboard.writeText(submission.briefSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <main className="py-16 md:py-24">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Context Column */}
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono text-xs text-[#00D8FF]">
              Project &amp; Workshop Inquiries
            </p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#EEF2F8] leading-[1.1]">
              Have an idea? Let&apos;s build something meaningful.
            </h1>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              Share your business context, storefront goals, or learning objectives. Every inquiry is validated and structured into an actionable project brief.
            </p>

            <div className="pt-4 border-t border-white/10 space-y-3 text-sm text-[#94A3B8]">
              <p className="font-mono text-xs text-[#64748B]">Inquiry Delivery Status</p>
              {config === null ? (
                <p>Checking server delivery configuration...</p>
              ) : config.contactDeliveryConfigured ? (
                <p className="text-[#EEF2F8]">
                  Live webhook delivery is active. Your inquiry will be forwarded directly.
                </p>
              ) : (
                <p className="text-[#CBD5E1] leading-relaxed">
                  Automated email/webhook forwarding is currently unconfigured (<code className="font-mono text-xs text-[#00D8FF]">CONTACT_WEBHOOK_URL</code>). Submitting this form validates your inquiry and generates a structured brief ready to copy.
                </p>
              )}

              {config?.publicEmail && (
                <p className="pt-2">
                  Direct Email:{" "}
                  <a
                    href={`mailto:${config.publicEmail}`}
                    className="text-[#00D8FF] underline underline-offset-4"
                  >
                    {config.publicEmail}
                  </a>
                </p>
              )}
              {config?.publicLocation && <p>Location: {config.publicLocation}</p>}
            </div>
          </div>

          {/* Right Validated Form Column */}
          <div className="lg:col-span-7 rounded-2xl border border-white/12 bg-[#0C1018] p-6 md:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                    Name <span className="text-[#00D8FF]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-xl border border-white/15 bg-[#090D15] px-4 py-2.5 text-sm text-[#EEF2F8] placeholder:text-[#64748B] focus:border-[#00D8FF]"
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                    Email <span className="text-[#00D8FF]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-xl border border-white/15 bg-[#090D15] px-4 py-2.5 text-sm text-[#EEF2F8] placeholder:text-[#64748B] focus:border-[#00D8FF]"
                    placeholder="you@company.com"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-business" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                    Business or Brand <span className="text-[#00D8FF]">*</span>
                  </label>
                  <input
                    id="contact-business"
                    name="business"
                    type="text"
                    required
                    value={form.business}
                    onChange={(e) => setForm({ ...form, business: e.target.value })}
                    aria-invalid={Boolean(errors.business)}
                    className="w-full rounded-xl border border-white/15 bg-[#090D15] px-4 py-2.5 text-sm text-[#EEF2F8] placeholder:text-[#64748B] focus:border-[#00D8FF]"
                    placeholder="Brand, store, or personal project"
                  />
                  {errors.business && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.business}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-type" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                    Project Type <span className="text-[#00D8FF]">*</span>
                  </label>
                  <select
                    id="contact-type"
                    name="projectType"
                    value={form.projectType}
                    onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-[#090D15] px-4 py-2.5 text-sm text-[#EEF2F8] focus:border-[#00D8FF]"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.projectType && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.projectType}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-budget" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                  Budget Range (Optional)
                </label>
                <select
                  id="contact-budget"
                  name="budget"
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  className="w-full rounded-xl border border-white/15 bg-[#090D15] px-4 py-2.5 text-sm text-[#EEF2F8] focus:border-[#00D8FF]"
                >
                  <option value="">Prefer to discuss scope first</option>
                  <option value="Under $1,500">Under $1,500</option>
                  <option value="$1,500 – $3,500">$1,500 – $3,500</option>
                  <option value="$3,500 – $7,500">$3,500 – $7,500</option>
                  <option value="$7,500+">$7,500+</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-description" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                  Project Description <span className="text-[#00D8FF]">*</span>
                </label>
                <textarea
                  id="contact-description"
                  name="description"
                  rows={5}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  aria-invalid={Boolean(errors.description)}
                  className="w-full rounded-xl border border-white/15 bg-[#090D15] px-4 py-3 text-sm text-[#EEF2F8] placeholder:text-[#64748B] focus:border-[#00D8FF]"
                  placeholder="Tell me about what you are building, the business problem you want to solve, and your ideal timeline..."
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs text-rose-400" role="alert">
                    {errors.description}
                  </p>
                )}
              </div>

              {serverError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-xs text-rose-200"
                >
                  {serverError}
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#64748B]">
                  Required fields marked with *
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#00D8FF] text-[#06080D] hover:bg-[#38E2FF] disabled:opacity-60 transition-colors"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      Validating Brief...
                    </>
                  ) : (
                    <>
                      Submit Inquiry
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Honest Submission Outcome Panel */}
            {submission && (
              <div
                aria-live="polite"
                className={`mt-6 rounded-xl border p-5 space-y-3 ${
                  submission.delivered
                    ? "border-emerald-500/40 bg-emerald-500/10"
                    : "border-amber-500/40 bg-amber-500/10"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#EEF2F8]">
                    {submission.delivered
                      ? "Inquiry Delivered"
                      : "Brief Validated — Delivery Not Configured"}
                  </p>
                  <span className="font-mono text-xs text-[#CBD5E1] tabular-nums">
                    Ref: {submission.receiptId}
                  </span>
                </div>

                <p className="text-xs text-[#CBD5E1] leading-relaxed">
                  {submission.message}
                </p>

                {submission.setupInstructions && (
                  <p className="font-mono text-[11px] text-amber-200">
                    Owner Setup: {submission.setupInstructions}
                  </p>
                )}

                <div className="pt-2">
                  <pre className="rounded-lg bg-[#06080D] border border-white/10 p-3 text-xs font-mono text-[#CBD5E1] whitespace-pre-wrap overflow-x-auto">
                    {submission.briefSummary}
                  </pre>
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#1E293B] text-[#EEF2F8] hover:bg-[#334155] transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#00D8FF]" aria-hidden="true" />
                        Copied Project Brief
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Copy Project Brief
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Optional Pre-Inquiry Strategic Scoper */}
        <section aria-label="Optional Strategic Architecture Brief" className="pt-8 border-t border-white/10">
          <StrategyStudioPanel />
        </section>
      </div>
    </main>
  );
}
