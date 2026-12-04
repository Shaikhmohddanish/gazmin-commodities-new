import type { Metadata } from "next";
import { PageSections } from "@/components/sections";
import { JsonLd, breadcrumbs } from "@/components/json-ld";
import { describe, pageMeta, verticals } from "@/content";

export const metadata: Metadata = pageMeta({ title: "Business Verticals", description: describe(`${verticals().map((v) => v.title).join(", ")}: ${verticals().flatMap((v) => v.names).join(", ")}.`), path: "/business-verticals/" });

export default function BusinessVerticals() {
  return (
    <>
      <PageSections slug="business-verticals" />
      <JsonLd data={breadcrumbs("Business Verticals", "/business-verticals/")} />
    </>
  );
}
