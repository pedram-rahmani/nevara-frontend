import { PagePlaceholder } from "@/components/shared/PagePlaceholder";

export const instant = false;

export default async function DoctorPage({
  params,
}: {
  params: Promise<{ slug: string; doctorSlug: string }>;
}) {
  const { slug, doctorSlug } = await params;
  return (
    <PagePlaceholder
      title="پروفایل پزشک"
      description={`پزشک «${doctorSlug}» در ارائه‌دهنده «${slug}»`}
    />
  );
}
