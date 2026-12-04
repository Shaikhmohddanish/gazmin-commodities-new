import type { Metadata } from "next";
import { PageSections } from "@/components/sections";
import { JsonLd, breadcrumbs } from "@/components/json-ld";
import { describe, hero, pageMeta } from "@/content";

export const metadata: Metadata = pageMeta({ title: "Corporate Profile", description: describe(hero("corporate-profile").sub), path: "/corporate-profile/" });

export default function CorporateProfile() {
  return (
    <>
      <PageSections slug="corporate-profile" />
      <JsonLd data={breadcrumbs("Corporate Profile", "/corporate-profile/")} />
    </>
  );
}
