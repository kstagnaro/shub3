import PageShell from "@/components/page-shell";

export default function NewListingPage() {
  return (
    <PageShell title="New Listing">
      <div className="rounded-lg border border-slate-200 bg-white p-8 text-center">
        <p className="text-slate-500 text-lg">Coming soon</p>
        <p className="text-slate-400 text-sm mt-1">
          New listing intake form will be available here.
        </p>
      </div>
    </PageShell>
  );
}
