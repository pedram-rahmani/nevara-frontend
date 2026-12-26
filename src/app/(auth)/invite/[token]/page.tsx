import { PagePlaceholder } from "@/components/shared/PagePlaceholder";

export const instant = false;

export default async function InvitePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  return (
    <PagePlaceholder
      title="پذیرش دعوت"
      description={`بررسی و تایید دعوت «${token}»`}
      badge="احراز هویت"
    />
  );
}
