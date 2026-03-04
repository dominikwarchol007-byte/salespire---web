import { Inbox } from "lucide-react";

export function EmptyState({
  title = "Nothing here yet",
  description = "Data will appear once campaigns are active.",
  icon: Icon = Inbox,
}: {
  title?: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
        <Icon className="h-5 w-5 text-muted-foreground" />
      </div>
      <h3 className="text-sm font-medium">{title}</h3>
      <p className="mt-1 max-w-xs text-[13px] text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
