import { PagePlaceholder } from "@/components/shared/PagePlaceholder";

export const instant = false;

export default async function BookingPage({
  params,
}: {
  params: Promise<{ providerSlug: string }>;
}) {
  const { providerSlug } = await params;
  return (
    <PagePlaceholder
      title="شروع رزرو"
      description={`رزرو خدمت از ارائه‌دهنده «${providerSlug}»`}
    />
  );
}
