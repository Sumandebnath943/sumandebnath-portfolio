import type { ReactNode } from "react";

/** One color pass for notebook covers. Keep source files and social cards intact. */
export default function NotebookLayout({ children }: { children: ReactNode }) {
  return (
    <div className="nb-site">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <filter id="nb-amber" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
            <feColorMatrix
              type="matrix"
              values=".98 -.25 .27 0 0   .02 .83 .15 0 0   -.38 1.33 .05 0 -.03   0 0 0 1 0"
            />
          </filter>
        </defs>
      </svg>
      {children}
    </div>
  );
}
