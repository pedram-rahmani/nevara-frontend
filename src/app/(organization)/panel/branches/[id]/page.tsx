import { PagePlaceholder } from "@/components/shared/PagePlaceholder";

export const instant = false;

export default async function OrganizationBranchDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <PagePlaceholder
      title="جزئیات شعبه"
      description={`مدیریت شعبه «${id}»`}
      badge="پنل سازمان"
    />
  );
}
