export default function WebsiteSection({
  children,
  id,
  title,
  description,
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 border-b border-neutral-200 py-8 first:pt-0 last:border-b-0 dark:border-neutral-800"
    >
      <div className="max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl dark:text-neutral-50">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 text-base leading-7 text-neutral-600 dark:text-neutral-400">
            {description}
          </p>
        ) : null}
      </div>
      <div className="mt-7">{children}</div>
    </section>
  );
}
