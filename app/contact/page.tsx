import type { Metadata } from "next";
import { PageSections } from "@/components/sections";
import { JsonLd, breadcrumbs } from "@/components/json-ld";
import { describe, hero, pageMeta } from "@/content";

export const metadata: Metadata = pageMeta({ title: "Contact", description: describe(hero("contact").sub), path: "/contact/" });

export default function Contact() {
  return (
    <>
      <PageSections slug="contact" />
      <JsonLd data={breadcrumbs("Contact", "/contact/")} />
    </>
  );
}
