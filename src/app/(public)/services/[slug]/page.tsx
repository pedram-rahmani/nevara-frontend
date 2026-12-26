import { PagePlaceholder } from "@/components/shared/PagePlaceholder";

export const instant = false;

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <PagePlaceholder
      title="صفحه خدمت"
      description={`اطلاعات خدمت «${slug}»`}
    />
  );
}
