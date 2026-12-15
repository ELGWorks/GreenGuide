import { cn } from "@/lib/utils";

interface Props {
  /** The section name. The biggest text in the section. */
  name: string;
  /** ONE short line under the name */
  description?: string;
  /** id applied to the <h2> so the parent <section> can use aria-labelledby */
  id: string;
  className?: string;
}

export function SectionHeading({ name, description, id, className }: Props) {
  return (
    <header className={cn("mx-auto mb-10 max-w-xl text-center sm:mb-14", className)}>
      <h2
        id={id}
        className="text-balance break-words text-2xl font-semibold leading-tight tracking-tight xs:text-3xl sm:text-4xl"
      >
        {name}
      </h2>
      {description ? (
        <p className="mt-3 text-pretty text-sm text-muted sm:mt-4 sm:text-base">{description}</p>
      ) : null}
    </header>
  );
}
