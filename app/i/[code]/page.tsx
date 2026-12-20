import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getInviteByCode } from "@/lib/invites";
import InviteView from "@/components/InviteView";
import { CARD } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  const { code } = await params;
  const inv = await getInviteByCode(code);
  if (!inv) return { title: "Nyota" };
  const c = inv.data.content;
  const who = c.name2 ? `${c.name1} & ${c.name2}` : c.name1;
  const heading = CARD[inv.data.occasion].heading;
  const title = `${who} | ${inv.data.language === "en" ? heading.en : heading.hi}`;
  return {
    title,
    description: [c.mainDate, c.venueName].filter(Boolean).join(" · ") || "You are invited",
    robots: { index: false, follow: false },
    openGraph: { title, description: "You are invited · आप सादर आमंत्रित हैं", images: [`/i/${code}/og`] },
  };
}

export default async function InvitePage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  if (!/^[A-Za-z0-9]{4,10}$/.test(code)) notFound();
  const inv = await getInviteByCode(code, true);
  if (!inv) notFound();
  return <InviteView data={inv.data} code={inv.code} />;
}
