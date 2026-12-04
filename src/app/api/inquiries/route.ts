import { NextRequest, NextResponse } from "next/server";

interface InquiryPayload {
  requestType?: string;
  fullName?: string;
  companyName?: string;
  businessEmail?: string;
  phoneNumber?: string;
  country?: string;
  industry?: string;
  productCategory?: string;
  productName?: string;
  requiredQuantity?: string;
  projectLocation?: string;
  technicalRequirements?: string;
  message?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as InquiryPayload;

    const fullName = body.fullName?.trim() ?? "";
    const companyName = body.companyName?.trim() ?? "";
    const businessEmail = body.businessEmail?.trim() ?? "";
    const country = body.country?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    const errors: Record<string, string> = {};
    if (!fullName) errors.fullName = "Full Name is required.";
    if (!companyName) errors.companyName = "Company Name is required.";
    if (!businessEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail)) {
      errors.businessEmail = "A valid Business Email is required.";
    }
    if (!country) errors.country = "Country is required.";
    if (!message && !body.technicalRequirements?.trim()) {
      errors.message = "Please enter project details or a message.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { ok: false, message: "Please correct the highlighted fields.", errors },
        { status: 400 }
      );
    }

    const referenceId = `EEI-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        receivedAt: new Date().toISOString(),
        summary: {
          requestType: body.requestType || "Request a Quote",
          fullName,
          companyName,
          businessEmail,
          productCategory: body.productCategory || "General Inquiry",
          productName: body.productName || "Not specified",
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to process inquiry payload." },
      { status: 400 }
    );
  }
}
