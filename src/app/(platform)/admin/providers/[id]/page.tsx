import { PagePlaceholder } from "@/components/shared/PagePlaceholder";

export const instant = false;

export default async function PlatformProviderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <PagePlaceholder
      title="جزئیات ارائه‌دهنده"
      description={`مدیریت ارائه‌دهنده «${id}»`}
      badge="پنل مدیر"
    />
  );
}
