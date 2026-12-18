"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryForm, type FieldDef } from "./EnquiryForm";

const productOptions = ["Ready-Mix Concrete", "Concrete Solid Blocks", "Coarse & Fine Aggregates", "Not sure yet"];

const fields: FieldDef[] = [
  { name: "name", label: "Full name", required: true, placeholder: "Your name" },
  { name: "phone", label: "Phone", type: "tel", required: true, placeholder: "+91" },
  { name: "company", label: "Company", placeholder: "Optional" },
  { name: "product", label: "Product", type: "select", options: productOptions },
  { name: "details", label: "Grade / type", placeholder: "e.g. M30, 20 mm, 6″ blocks" },
  { name: "quantity", label: "Quantity", placeholder: "e.g. 120 m³, 5,000 blocks" },
  { name: "location", label: "Site location", wide: true, placeholder: "Area / project name" },
  { name: "message", label: "Notes", type: "textarea", placeholder: "Pour date, pump needed, anything else" },
];

export function QuoteForm() {
  const params = useSearchParams();
  const product = params.get("product");
  return (
    <EnquiryForm
      title="Request a quote"
      intro="Tell us what you need. We'll reply with pricing and availability."
      fields={fields}
      greeting="Hello Sri Vari Group, I'd like a quote."
      subject="Quote request"
      initial={{
        product: productOptions.find((o) => o === product) ?? productOptions[0],
        details: params.get("mix") ?? "",
      }}
    />
  );
}
