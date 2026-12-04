"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/categories";
import { INDUSTRIES } from "@/data/industries";

export type InquiryMode = "quote" | "inquiry" | "catalogue" | "sales";

interface InquiryFormProps {
  defaultMode?: InquiryMode;
  defaultCategory?: string;
  defaultProduct?: string;
  compact?: boolean;
}

const MODE_LABELS: Record<InquiryMode, { title: string; submitLabel: string; description: string }> = {
  quote: {
    title: "Request a Quote",
    submitLabel: "Submit Inquiry",
    description:
      "Submit equipment requirements, target quantities, and project location for commercial quotation.",
  },
  inquiry: {
    title: "Product & Technical Inquiry",
    submitLabel: "Submit Inquiry",
    description:
      "Request product specifications, datasheet availability, or technical compatibility guidance.",
  },
  catalogue: {
    title: "Request a Product Catalogue",
    submitLabel: "Request a Product Catalogue",
    description:
      "Request a consolidated Emerald Energies Infrastructure product overview covering Categories A–J.",
  },
  sales: {
    title: "Contact Sales Team",
    submitLabel: "Contact Sales Team",
    description:
      "Connect directly with our commercial and procurement specialists for project scoping.",
  },
};

export default function InquiryForm({
  defaultMode = "quote",
  defaultCategory = "",
  defaultProduct = "",
  compact = false,
}: InquiryFormProps) {
  const [mode, setMode] = useState<InquiryMode>(defaultMode);
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    businessEmail: "",
    phoneNumber: "",
    country: "",
    industry: "",
    productCategory: defaultCategory,
    productName: defaultProduct,
    requiredQuantity: "",
    projectLocation: "",
    technicalRequirements: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateClient = () => {
    const nextErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) nextErrors.fullName = "Full Name is required.";
    if (!formData.companyName.trim()) nextErrors.companyName = "Company Name is required.";
    if (!formData.businessEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.businessEmail)) {
      nextErrors.businessEmail = "Please provide a valid Business Email.";
    }
    if (!formData.country.trim()) nextErrors.country = "Country is required.";
    if (!formData.message.trim() && !formData.technicalRequirements.trim()) {
      nextErrors.message = "Please enter your message or technical requirements.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (!validateClient()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType: MODE_LABELS[mode].title,
          ...formData,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        if (json.errors) setErrors(json.errors);
        setServerError(json.message || "Unable to submit your inquiry. Please check your entries.");
      } else {
        setSubmittedRef(json.referenceId);
      }
    } catch {
      setServerError("Network error while submitting inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (field: string) =>
    `w-full px-3.5 py-2.5 text-sm bg-white border text-[#10212B] placeholder:text-slate-400 focus:outline-none focus:border-[#087F68] transition-colors ${
      errors[field] ? "border-red-500" : "border-slate-300"
    }`;

  if (submittedRef) {
    return (
      <div className="bg-[#DDF2E8]/40 border border-[#087F68] p-8">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-7 h-7 text-[#087F68] shrink-0 mt-0.5" />
          <div>
            <h3 className="text-lg font-bold text-[#10212B] mb-2">
              {MODE_LABELS[mode].title} Received
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed mb-3">
              Thank you, <span className="font-semibold">{formData.fullName}</span>. Your request for{" "}
              <span className="font-semibold">{formData.companyName}</span> has been recorded for
              commercial and technical review.
            </p>
            <p className="text-xs font-mono bg-white border border-slate-200 inline-block px-3 py-1.5 text-[#075B4B] mb-5">
              Reference ID: {submittedRef}
            </p>
            <div>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setFormData((prev) => ({ ...prev, requiredQuantity: "", technicalRequirements: "", message: "" }));
                }}
                className="text-sm font-semibold text-[#087F68] hover:text-[#075B4B] underline underline-offset-4 cursor-pointer"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 p-6 sm:p-8">
      {!compact && (
        <div className="flex flex-wrap gap-px bg-slate-200 border border-slate-200 mb-7">
          {(["quote", "catalogue", "sales", "inquiry"] as InquiryMode[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setMode(item)}
              className={`flex-1 min-w-[140px] px-4 py-3 text-xs font-semibold transition-colors cursor-pointer ${
                mode === item
                  ? "bg-[#10212B] text-white"
                  : "bg-[#F5F7F6] text-[#10212B] hover:bg-white"
              }`}
            >
              {MODE_LABELS[item].title}
            </button>
          ))}
        </div>
      )}

      <div className="mb-6 pb-5 border-b border-slate-200">
        <h3 className="text-xl font-bold text-[#10212B]">{MODE_LABELS[mode].title}</h3>
        <p className="text-sm text-slate-600 mt-1">{MODE_LABELS[mode].description}</p>
      </div>

      {serverError && (
        <div className="mb-6 p-3.5 bg-red-50 border border-red-200 flex items-center gap-2.5 text-sm text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="fullName" className="block text-xs font-semibold text-[#10212B] mb-1.5">
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={inputClass("fullName")}
              required
            />
            {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>}
          </div>

          <div>
            <label htmlFor="companyName" className="block text-xs font-semibold text-[#10212B] mb-1.5">
              Company Name <span className="text-red-600">*</span>
            </label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Enter organization or company name"
              className={inputClass("companyName")}
              required
            />
            {errors.companyName && <p className="text-xs text-red-600 mt-1">{errors.companyName}</p>}
          </div>

          <div>
            <label htmlFor="businessEmail" className="block text-xs font-semibold text-[#10212B] mb-1.5">
              Business Email <span className="text-red-600">*</span>
            </label>
            <input
              id="businessEmail"
              name="businessEmail"
              type="email"
              value={formData.businessEmail}
              onChange={handleChange}
              placeholder="name@company.com"
              className={inputClass("businessEmail")}
              required
            />
            {errors.businessEmail && <p className="text-xs text-red-600 mt-1">{errors.businessEmail}</p>}
          </div>

          <div>
            <label htmlFor="phoneNumber" className="block text-xs font-semibold text-[#10212B] mb-1.5">
              Phone Number
            </label>
            <input
              id="phoneNumber"
              name="phoneNumber"
              type="tel"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="Include country code"
              className={inputClass("phoneNumber")}
            />
          </div>

          <div>
            <label htmlFor="country" className="block text-xs font-semibold text-[#10212B] mb-1.5">
              Country <span className="text-red-600">*</span>
            </label>
            <input
              id="country"
              name="country"
              type="text"
              value={formData.country}
              onChange={handleChange}
              placeholder="Target country"
              className={inputClass("country")}
              required
            />
            {errors.country && <p className="text-xs text-red-600 mt-1">{errors.country}</p>}
          </div>

          <div>
            <label htmlFor="industry" className="block text-xs font-semibold text-[#10212B] mb-1.5">
              Industry
            </label>
            <select
              id="industry"
              name="industry"
              value={formData.industry}
              onChange={handleChange}
              className={inputClass("industry")}
            >
              <option value="">Select Industry Sector</option>
              {INDUSTRIES.map((ind) => (
                <option key={ind.slug} value={ind.title}>
                  {ind.title}
                </option>
              ))}
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="productCategory" className="block text-xs font-semibold text-[#10212B] mb-1.5">
              Product Category
            </label>
            <select
              id="productCategory"
              name="productCategory"
              value={formData.productCategory}
              onChange={handleChange}
              className={inputClass("productCategory")}
            >
              <option value="">Select Product Category</option>
              {PRODUCT_CATEGORIES.map((cat) => (
                <option key={cat.slug} value={cat.name}>
                  {cat.code}. {cat.name}
                </option>
              ))}
              <option value="Multiple Categories / Turnkey Package">
                Multiple Categories / Turnkey Package
              </option>
            </select>
          </div>

          <div>
            <label htmlFor="productName" className="block text-xs font-semibold text-[#10212B] mb-1.5">
              Product Name
            </label>
            <input
              id="productName"
              name="productName"
              type="text"
              value={formData.productName}
              onChange={handleChange}
              placeholder="Specific model or product type"
              className={inputClass("productName")}
            />
          </div>

          <div>
            <label htmlFor="requiredQuantity" className="block text-xs font-semibold text-[#10212B] mb-1.5">
              Required Quantity
            </label>
            <input
              id="requiredQuantity"
              name="requiredQuantity"
              type="text"
              value={formData.requiredQuantity}
              onChange={handleChange}
              placeholder="e.g., 50 units, 10 MWp, 4 MWh"
              className={inputClass("requiredQuantity")}
            />
          </div>

          <div>
            <label htmlFor="projectLocation" className="block text-xs font-semibold text-[#10212B] mb-1.5">
              Project Location
            </label>
            <input
              id="projectLocation"
              name="projectLocation"
              type="text"
              value={formData.projectLocation}
              onChange={handleChange}
              placeholder="City / Region / Delivery Port"
              className={inputClass("projectLocation")}
            />
          </div>
        </div>

        <div>
          <label htmlFor="technicalRequirements" className="block text-xs font-semibold text-[#10212B] mb-1.5">
            Technical Requirements
          </label>
          <textarea
            id="technicalRequirements"
            name="technicalRequirements"
            rows={3}
            value={formData.technicalRequirements}
            onChange={handleChange}
            placeholder="Voltage class, capacity, grid frequency (50/60 Hz), environmental rating, or applicable standards"
            className={inputClass("technicalRequirements")}
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-xs font-semibold text-[#10212B] mb-1.5">
            Message <span className="text-red-600">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Share project timeline, procurement scope, or general inquiries"
            className={inputClass("message")}
          />
          {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 bg-[#087F68] hover:bg-[#075B4B] disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 transition-colors cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            {submitting ? "Submitting..." : MODE_LABELS[mode].submitLabel}
          </button>

          {!compact && (
            <>
              <button
                type="button"
                onClick={() => setMode("catalogue")}
                className="inline-flex items-center gap-2 bg-[#F5F7F6] hover:bg-[#DDF2E8] border border-slate-300 text-[#10212B] text-xs font-semibold px-4 py-3.5 transition-colors cursor-pointer"
              >
                Request a Product Catalogue
              </button>
              <button
                type="button"
                onClick={() => setMode("sales")}
                className="inline-flex items-center gap-2 bg-white hover:bg-[#F5F7F6] border border-slate-300 text-[#10212B] text-xs font-semibold px-4 py-3.5 transition-colors cursor-pointer"
              >
                Contact Sales Team
              </button>
            </>
          )}
        </div>
      </form>
    </div>
  );
}
