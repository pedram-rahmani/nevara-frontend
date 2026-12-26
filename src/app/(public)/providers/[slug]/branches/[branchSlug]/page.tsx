import { PagePlaceholder } from "@/components/shared/PagePlaceholder";

export const instant = false;

export default async function BranchPage({
  params,
}: {
  params: Promise<{ slug: string; branchSlug: string }>;
}) {
  const { slug, branchSlug } = await params;
  return (
    <PagePlaceholder
      title="صفحه شعبه"
      description={`شعبه «${branchSlug}» از ارائه‌دهنده «${slug}»`}
    />
  );
}
