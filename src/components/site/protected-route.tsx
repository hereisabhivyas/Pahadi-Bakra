import type { ReactNode } from "react";

export function ProtectedRoute({ children }: { children?: ReactNode }) {
  if (children) return <>{children}</>;

  return (
    <main className="section site-width">
      <div className="mx-auto max-w-2xl rounded-lg border border-border bg-card p-8 text-center shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Admin</p>
        <h1 className="mt-3 font-display text-4xl text-foreground">
          Administration is not enabled
        </h1>
        <p className="mt-4 text-muted-foreground">
          This area will be available after a secured backend, user authentication, and role-based
          permissions are connected.
        </p>
      </div>
    </main>
  );
}
