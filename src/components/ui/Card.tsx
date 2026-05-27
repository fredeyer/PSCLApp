import { ReactNode } from 'react';

export function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
        <h2 className="flex items-center gap-3 text-base font-semibold text-slate-950">
          <span className="h-5 w-1 rounded-full bg-primary" aria-hidden="true" />
          {title}
        </h2>
      </div>
      <div className="space-y-4 px-5 py-5">
      {children}
      </div>
    </section>
  );
}
