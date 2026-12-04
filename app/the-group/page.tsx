import type { Metadata } from "next";
import { PageSections } from "@/components/sections";
import { JsonLd, breadcrumbs } from "@/components/json-ld";
import { blocks, describe, firstSentence, pageMeta } from "@/content";

export const metadata: Metadata = pageMeta({ title: "The Group", description: describe(firstSentence(blocks("the-group")[0].html)), path: "/the-group/" });

export default function TheGroup() {
  return (
    <>
      <PageSections slug="the-group" />
      <JsonLd data={breadcrumbs("The Group", "/the-group/")} />
    </>
  );
}
