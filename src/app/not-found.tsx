import Link from "next/link";
import { TwoToneHeadline } from "@/components/ui/TwoToneHeadline";

export default function NotFound() {
  return (
    <section
      data-surface="ink"
      className="editorial-container flex min-h-[100svh] flex-col justify-center bg-ink py-28"
    >
      <p className="type-mono text-signal-hi">[404] — ROUTE NOT FOUND</p>
      <TwoToneHeadline
        as="h1"
        line1="PAGE"
        line2="NOT FOUND"
        className="mt-5"
      />
      <p className="type-body-l mt-6 max-w-[48ch] text-ash">
        The route you requested does not exist in this portfolio.
      </p>
      <div className="mt-8">
        <Link
          href="/"
          className="type-mono inline-flex items-center gap-3 bg-signal px-6 py-3.5 font-medium text-bone transition-colors hover:bg-bone hover:text-ink"
        >
          <span>← RETURN HOME</span>
        </Link>
      </div>
    </section>
  );
}
