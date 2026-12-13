import { PiClockCounterClockwiseLight } from "react-icons/pi";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ActivityEntry } from "@/lib/data/activity";

function formatRelativeTime(iso: string) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const minutes = Math.round(diffMs / 60_000);
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

  if (minutes < 1) return "Just now";
  if (minutes < 60) return rtf.format(-minutes, "minute");
  const hours = Math.round(minutes / 60);
  if (hours < 24) return rtf.format(-hours, "hour");
  const days = Math.round(hours / 24);
  return rtf.format(-days, "day");
}

export default function RecentActivity({ entries }: { entries: ActivityEntry[] }) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Recent activity</CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        {entries.length === 0 ? (
          <p className="flex h-full items-center justify-center py-6 text-center text-[0.88rem] text-cocoa-muted">
            Nothing yet — changes you make in the admin will show up here.
          </p>
        ) : (
          <ul className="space-y-4">
            {entries.map((entry, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-blush text-cocoa-muted">
                  <PiClockCounterClockwiseLight size={14} />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.88rem] text-cocoa">{entry.message}</p>
                  <p className="text-[0.76rem] text-cocoa-muted">
                    {formatRelativeTime(entry.at)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
