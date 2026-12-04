import type { Metadata } from "next";
import { PageSections } from "@/components/sections";
import { JsonLd, breadcrumbs } from "@/components/json-ld";
import { blocks, describe, firstSentence, pageMeta } from "@/content";

export const metadata: Metadata = pageMeta({ title: "Why GazMin", description: describe(firstSentence(blocks("why-gazmin")[0].html)), path: "/why-gazmin/" });

export default function WhyGazmin() {
  return (
    <>
      <PageSections slug="why-gazmin" />
      <JsonLd data={breadcrumbs("Why GazMin", "/why-gazmin/")} />
    </>
  );
}
