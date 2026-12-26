import { PagePlaceholder } from "@/components/shared/PagePlaceholder";

export const instant = false;

export default async function PractitionerPatientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <PagePlaceholder
      title="پرونده بیمار مرتبط"
      description={`مشاهده پرونده بیمار «${id}»`}
      badge="پنل پزشک"
    />
  );
}
