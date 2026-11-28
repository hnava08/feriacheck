import { HoldStatus } from "@/lib/feriacheck";
import { statusTone } from "@/lib/format";

export function StatusChip({
  status,
  dark = false,
}: {
  status: HoldStatus;
  dark?: boolean;
}) {
  const tone = statusTone(status);
  const darkMap: Record<HoldStatus, { bg: string; fg: string }> = {
    [HoldStatus.Pending]: { bg: "rgba(157,79,52,0.35)", fg: "#f0c3b2" },
    [HoldStatus.Accepted]: { bg: "rgba(23,107,74,0.4)", fg: "#95d5b2" },
    [HoldStatus.Completed]: { bg: "rgba(255,255,255,0.14)", fg: "#ffffff" },
    [HoldStatus.Cancelled]: { bg: "rgba(255,255,255,0.08)", fg: "#c8d0cb" },
  };

  const style = dark ? darkMap[status] : { bg: tone.bg, fg: tone.fg };

  return (
    <span
      className="fc-chip"
      style={{ background: style.bg, color: style.fg }}
    >
      {tone.label}
    </span>
  );
}
