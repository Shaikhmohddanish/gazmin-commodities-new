import type { Metadata } from "next";
import { PageSections } from "@/components/sections";
import { JsonLd, breadcrumbs } from "@/components/json-ld";
import { describe, hero, pageMeta, quotes } from "@/content";

export const metadata: Metadata = pageMeta({ title: "Careers", description: describe(`${hero("careers").sub} ${quotes("careers")[0].text}`), path: "/careers/" });

export default function Careers() {
  return (
    <>
      <PageSections slug="careers" />
      <JsonLd data={breadcrumbs("Careers", "/careers/")} />
    </>
  );
}
