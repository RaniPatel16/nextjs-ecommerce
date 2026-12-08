"use client";

export default function GlobalAppError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#F5F5F6] px-4">
      <div className="max-w-md rounded-sm border border-[#EAEAEC] bg-white p-8 text-center">
        <h2 className="text-lg font-extrabold uppercase tracking-wider text-[#282C3F]">
          Something Went Wrong
        </h2>
        <p className="mt-2 text-xs text-[#696B79]">
          {error.message || "An unexpected error occurred while loading this page."}
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="mt-5 rounded-sm bg-[#FF3F6C] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#e6335e]"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
