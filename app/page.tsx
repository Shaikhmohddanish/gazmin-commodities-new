import type { Metadata } from "next";
import { PageSections } from "@/components/sections";
import { contact, pageMeta } from "@/content";

export const metadata: Metadata = {
  ...pageMeta({ description: contact.footerLine, path: "/" }),
  title: { absolute: "GazMin Commodities | Assured, long-term access to essential resources" },
};

/** Home: the demo's hero and ticker, then the WordPress Home page's sections. */
export default function Home() {
  return <PageSections slug="home" />;
}
