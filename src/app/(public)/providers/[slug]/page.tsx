import { PagePlaceholder } from "@/components/shared/PagePlaceholder";

export const instant = false;

export default async function ProviderPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <PagePlaceholder
      title="صفحه ارائه‌دهنده"
      description={`اطلاعات عمومی ارائه‌دهنده «${slug}»`}
    />
  );
}
