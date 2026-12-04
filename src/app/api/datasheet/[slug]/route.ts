import { NextRequest, NextResponse } from "next/server";
import { getProductBySlug } from "@/data/products";
import { getCategoryBySlug } from "@/data/categories";
import { SITE_INFO } from "@/data/site";

function escapePdfText(input: string): string {
  return input
    .replace(/[^\x20-\x7E]/g, "-")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += " " + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function buildSimplePdf(lines: { text: string; size?: number; bold?: boolean; color?: [number, number, number]; gapAfter?: number }[]): Buffer {
  const ops: string[] = [];
  // Header banner
  ops.push("0.031 0.498 0.408 rg"); // #087F68
  ops.push("0 742 612 50 re f");
  ops.push("1 1 1 rg");
  ops.push("BT /F2 13 Tf 44 770 Td (EMERALD ENERGIES INFRASTRUCTURE) Tj ET");
  ops.push("0.867 0.949 0.910 rg");
  ops.push("BT /F1 9 Tf 44 755 Td (TECHNICAL PRODUCT DATASHEET | Engineering a Sustainable Energy Future.) Tj ET");

  let y = 716;
  for (const line of lines) {
    if (y < 68) break;
    const size = line.size ?? 10;
    const font = line.bold ? "/F2" : "/F1";
    const [r, g, b] = line.color ?? [0.063, 0.129, 0.169];
    ops.push(`${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} rg`);
    ops.push(`BT ${font} ${size} Tf 44 ${y} Td (${escapePdfText(line.text)}) Tj ET`);
    y -= size + (line.gapAfter ?? 5);
  }

  // Footer rule
  ops.push("0.82 0.85 0.87 RG 0.5 w 44 48 m 568 48 l S");
  ops.push("0.35 0.40 0.45 rg");
  ops.push(
    `BT /F1 8 Tf 44 34 Td (${escapePdfText(
      `${SITE_INFO.companyName} | ${SITE_INFO.contactPlaceholders.headquarters} | ${SITE_INFO.contactPlaceholders.email} | ${SITE_INFO.contactPlaceholders.phone}`
    )}) Tj ET`
  );

  const streamContent = ops.join("\n");
  const objects: string[] = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n",
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
    `6 0 obj\n<< /Length ${Buffer.byteLength(streamContent, "utf8")} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj;
  }
  const xrefOffset = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return Buffer.from(pdf, "utf8");
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const product = getProductBySlug(slug);

  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  const category = getCategoryBySlug(product.categorySlug);
  const lines: { text: string; size?: number; bold?: boolean; color?: [number, number, number]; gapAfter?: number }[] = [
    { text: product.name, size: 16, bold: true, color: [0.063, 0.129, 0.169], gapAfter: 6 },
    {
      text: `Category ${category?.code ?? ""}: ${category?.name ?? product.categorySlug}  |  Type: ${product.productType}`,
      size: 9.5,
      bold: true,
      color: [0.027, 0.357, 0.294],
      gapAfter: 10,
    },
  ];

  if (product.bessClassification) {
    lines.push({
      text: `BESS Classification: ${product.bessClassification}`,
      size: 10,
      bold: true,
      color: [0.031, 0.498, 0.408],
      gapAfter: 8,
    });
  }

  lines.push({ text: "PRODUCT OVERVIEW", size: 10.5, bold: true, color: [0.031, 0.498, 0.408], gapAfter: 4 });
  for (const l of wrapText(product.description, 88)) {
    lines.push({ text: l, size: 9.5, gapAfter: 3 });
  }
  lines.push({ text: "", size: 6, gapAfter: 2 });

  lines.push({ text: "TECHNICAL SPECIFICATIONS", size: 10.5, bold: true, color: [0.031, 0.498, 0.408], gapAfter: 4 });
  for (const spec of product.specifications) {
    const row = `${spec.label}: ${spec.value}`;
    for (const l of wrapText(row, 88)) {
      lines.push({ text: l, size: 9, gapAfter: 3 });
    }
  }
  lines.push({ text: "", size: 6, gapAfter: 2 });

  lines.push({ text: "KEY FEATURES", size: 10.5, bold: true, color: [0.031, 0.498, 0.408], gapAfter: 4 });
  for (const feat of product.keyFeatures) {
    for (const l of wrapText(`- ${feat}`, 88)) {
      lines.push({ text: l, size: 9, gapAfter: 3 });
    }
  }
  lines.push({ text: "", size: 6, gapAfter: 2 });

  lines.push({ text: "COMMERCIAL & DOCUMENTATION NOTICE", size: 10, bold: true, color: [0.031, 0.498, 0.408], gapAfter: 4 });
  for (const l of wrapText(`${SITE_INFO.pricingNotice} ${product.documentationNote}`, 88)) {
    lines.push({ text: l, size: 9, gapAfter: 3 });
  }

  const pdfBuffer = buildSimplePdf(lines);
  return new NextResponse(new Uint8Array(pdfBuffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="emerald-energies-${product.slug}-datasheet.pdf"`,
      "Cache-Control": "no-store",
    },
  });
}
