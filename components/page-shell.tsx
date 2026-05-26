interface PageShellProps {
  title: string;
  children: React.ReactNode;
}

export default function PageShell({ title, children }: PageShellProps) {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <header className="px-8 py-5 border-b border-slate-200 bg-white flex-shrink-0">
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
      </header>
      <main className="flex-1 overflow-y-auto p-8">{children}</main>
    </div>
  );
}
