"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import InquiryForm, { InquiryMode } from "@/components/InquiryForm";

export default function ContactPageClient() {
  const searchParams = useSearchParams();
  const rawMode = searchParams.get("mode");
  const mode: InquiryMode =
    rawMode === "catalogue" || rawMode === "sales" || rawMode === "inquiry"
      ? rawMode
      : "quote";
  const category = searchParams.get("category") ?? "";
  const product = searchParams.get("product") ?? "";

  return (
    <InquiryForm
      key={`${mode}-${category}-${product}`}
      defaultMode={mode}
      defaultCategory={category}
      defaultProduct={product}
    />
  );
}
