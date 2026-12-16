import type { ReactNode } from "react";

/** The cover treatment is shared by all notebook routes. It only changes
 * pixels with more blue than green, leaving paper, skin and warm ink alone.
 * Keep original files, alt text and social previews intact. */
export default function NotebookLayout({ children }: { children: ReactNode }) {
  return (
    <div className="nb-site">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <filter id="nb-amber" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
            <feColorMatrix
              in="SourceGraphic"
              values="0 -.72 .72 0 0   0 -.39 .39 0 0   0 0 0 0 0   0 0 0 1 0"
              result="heat"
            />
            <feComposite in="SourceGraphic" in2="heat" operator="arithmetic" k2="1" k3="1" result="lit" />
            <feColorMatrix
              in="SourceGraphic"
              values="0 0 0 0 1   0 0 0 0 1   0 1 0 0 0   0 0 0 1 0"
              result="limit"
            />
            <feBlend in="lit" in2="limit" mode="darken" />
          </filter>
        </defs>
      </svg>
      {children}
    </div>
  );
}
