export function ProjectMeta({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-2 gap-y-2">
      {items.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
