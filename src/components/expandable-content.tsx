"use client";

import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa6";
import PrimaryButton from "@/components/primary-button";
import { cn } from "@/lib/utils";

const COLLAPSED_HEIGHT = 320; // px, must match `max-h-80`
// Not worth a button if it would only reveal a few more lines.
const MIN_HIDDEN_HEIGHT = 96;

/**
 * Clips long content behind a "see more" button. The content is only hidden
 * visually, so all of it stays in the HTML for search engines.
 */
const ExpandableContent = ({ children }: { children: ReactNode }) => {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  // null until measured; start collapsed so long content doesn't flash open
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const observer = new ResizeObserver(() => setHeight(content.offsetHeight));
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  const collapsible =
    height === null || height > COLLAPSED_HEIGHT + MIN_HIDDEN_HEIGHT;
  const collapsed = collapsible && !expanded;

  const toggle = () => {
    setExpanded((prev) => !prev);

    // When closing from far down, bring the section back into view
    const root = rootRef.current;
    if (expanded && root && root.getBoundingClientRect().top < 0) {
      root.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div ref={rootRef} className="scroll-mt-40">
      {/* biome-ignore lint/a11y/noStaticElementInteractions: only reacts to focus moving into a child link */}
      <div
        id={id}
        className={cn(
          "-mx-3 overflow-clip px-3 transition-[max-height] duration-500 ease-in-out motion-reduce:transition-none",
          collapsed &&
            "max-h-80 [-webkit-mask-image:linear-gradient(to_bottom,black_50%,transparent)] [mask-image:linear-gradient(to_bottom,black_50%,transparent)]",
        )}
        style={expanded && height !== null ? { maxHeight: height } : undefined}
        // Keyboard users must not land on a link that is clipped out of sight
        onFocus={() => setExpanded(true)}
      >
        <div ref={contentRef}>{children}</div>
      </div>

      {collapsible && (
        <div className="mt-6 flex justify-center">
          <PrimaryButton
            type="button"
            variant="outline"
            onClick={toggle}
            aria-expanded={expanded}
            aria-controls={id}
            iconRight={
              expanded ? (
                <FaChevronUp className="text-primary" />
              ) : (
                <FaChevronDown className="text-primary" />
              )
            }
          >
            {expanded ? "কম দেখুন" : "আরো দেখুন"}
          </PrimaryButton>
        </div>
      )}
    </div>
  );
};

export default ExpandableContent;
