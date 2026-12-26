import { PagePlaceholder } from "@/components/shared/PagePlaceholder";

export const instant = false;

export default async function OrganizationPatientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <PagePlaceholder
      title="پروفایل عمومی بیمار"
      description={`اطلاعات عمومی بیمار «${id}»`}
      badge="پنل سازمان"
    />
  );
}
