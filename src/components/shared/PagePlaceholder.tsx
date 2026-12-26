interface PagePlaceholderProps {
  title: string;
  description: string;
  badge?: string;
}

export function PagePlaceholder({
  title,
  description,
  badge = "در حال توسعه",
}: PagePlaceholderProps) {
  return (
    <main className="flex min-h-[calc(100vh-2rem)] items-center justify-center px-6 py-16">
      <section className="w-full max-w-3xl rounded-3xl border border-border bg-surface p-8 text-right shadow-sm sm:p-12">
        <span className="inline-flex rounded-full bg-primary-soft px-3 py-1 text-xs font-medium text-primary">
          {badge}
        </span>
        <h1 className="mt-5 text-3xl font-bold text-content sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 text-base leading-8 text-content-muted">
          {description}
        </p>
      </section>
    </main>
  );
}
