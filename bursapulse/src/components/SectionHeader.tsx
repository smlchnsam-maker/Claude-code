export default function SectionHeader({
  title,
  count,
}: {
  title: string;
  count?: number;
}) {
  return (
    <div className="flex items-end justify-between border-b-2 border-foreground pb-3 mb-2">
      <h2 className="font-serif text-2xl">{title}</h2>
      {typeof count === "number" && (
        <span className="text-sm text-muted">{count} total</span>
      )}
    </div>
  );
}
