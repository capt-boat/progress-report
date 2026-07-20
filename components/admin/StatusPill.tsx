import type { StatusKey } from "@/types/progress";

// Exact colors from the conditional formatting rules on PROGRESS_TRACKER /
// DASHBOARD_SUMMARY in STAGE_System_Builder.gs (styleHeaderRow / the
// setConditionalFormatRules calls), so this pill matches the Sheet 1:1.
const STYLES: Record<StatusKey, { bg: string; fg: string }> = {
  ready: { bg: "#C8E6C9", fg: "#1B5E20" },
  "on-track": { bg: "#FFF9C4", fg: "#7A5C00" },
  "needs-attention": { bg: "#FFCDD2", fg: "#C62828" },
};

export default function StatusPill({ statusKey, label }: { statusKey: StatusKey; label: string }) {
  const { bg, fg } = STYLES[statusKey];
  return (
    <span
      className="inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold"
      style={{ backgroundColor: bg, color: fg }}
    >
      {label}
    </span>
  );
}
