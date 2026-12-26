import { PagePlaceholder } from "@/components/shared/PagePlaceholder";

export const instant = false;

export default async function OrganizationAppointmentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <PagePlaceholder
      title="جزئیات نوبت"
      description={`مدیریت نوبت «${id}»`}
      badge="پنل سازمان"
    />
  );
}
