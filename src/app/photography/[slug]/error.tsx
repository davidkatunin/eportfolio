"use client";

export default function PhotographyProjectError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="w-full px-6 py-8">
      <h1 className="text-3xl font-light">Gallery unavailable</h1>
      <p className="mt-3 text-gray-400">
        Something went wrong while loading this gallery. Please try again.
      </p>
      <div className="mt-4 flex flex-wrap gap-4">
        <button
          type="button"
          onClick={reset}
          className="text-[#00f5ff] hover:text-[#00c0cc]"
        >
          Try again
        </button>
        <a
          href="/#contact"
          className="text-[#00f5ff] hover:text-[#00c0cc]"
        >
          Report this issue
        </a>
      </div>
    </section>
  );
}
