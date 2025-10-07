import type { PropsWithChildren } from "react";

export const Layout: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="flex h-screen flex-col bg-[var(--color-bg-dark)]">
      <header className="h-16 bg-[var(--color-primary)] border-b border-[var(--color-border)]" />

      <main className="flex flex-1 overflow-hidden">
        {/* <aside className="w-64 bg-[var(--color-primary-dark)] border-r border-[var(--color-border)] overflow-y-auto">
          <div className="p-4 text-white">
            sider
          </div>
        </aside> */}

        <section className="flex-1 overflow-y-auto bg-[var(--color-bg-dark)] text-white">
          <div className="p-6">{children}</div>
        </section>
      </main>
    </div>
  );
};
