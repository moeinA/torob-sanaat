import { notFound } from "next/navigation";
import { INDUSTRIAL_ZONES } from "@/lib/taxonomy";
import { ZoneDetailClient } from "@/components/ZoneDetailClient";

export function generateStaticParams() {
  return INDUSTRIAL_ZONES.map((zone) => ({ zoneId: zone.id }));
}

export default async function IndustrialZonePage({
  params,
}: {
  params: Promise<{ zoneId: string }>;
}) {
  const { zoneId } = await params;
  const zone = INDUSTRIAL_ZONES.find((z) => z.id === zoneId);

  if (!zone) {
    notFound();
  }

  return <ZoneDetailClient zone={zone} />;
}
