import type { Metadata } from "next";
import GcdLcmCalculator from "@/components/tools/GcdLcmCalculator";
import ToolPageLayout from "@/components/tools/ToolPageLayout";
import { getToolMetadata, getToolPageContent, type ToolKey } from "@/lib/tools-content";
import { normalizeLang } from "@/lib/routes";

type PageProps = { params: Promise<{ lang: string }> };
const toolKey: ToolKey = "gcdLcmCalculator";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  return getToolMetadata(toolKey, lang);
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;
  const currentLang = normalizeLang(lang);
  const content = getToolPageContent(toolKey, currentLang);
  return (
    <ToolPageLayout content={content} lang={currentLang} routeKey={toolKey}>
      <GcdLcmCalculator lang={currentLang} />
    </ToolPageLayout>
  );
}
