import type { ReactNode } from "react";

export default function NotebookLayout({ children }: { children: ReactNode }) {
  return <div className="nb-site">{children}</div>;
}
