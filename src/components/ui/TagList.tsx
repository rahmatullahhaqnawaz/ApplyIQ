"use client";

interface TagListProps {
  items: string[];
  onChange: (items: string[]) => void;
  label: string;
  placeholder?: string;
  tagColor?: "brand" | "slate";
}

export function TagList({
  items,
  onChange,
  label,
  placeholder = "Add item…",
  tagColor = "brand",
}: TagListProps) {
  const tagStyles =
    tagColor === "brand"
      ? "bg-brand-50 text-brand-800 border-brand-200"
      : "bg-slate-100 text-slate-700 border-slate-200";

  function addItem(value: string) {
    const trimmed = value.trim();
    if (!trimmed || items.includes(trimmed)) return;
    onChange([...items, trimmed]);
  }

  function removeItem(index: number) {
    onChange(items.filter((_, i) => i !== index));
  }

  return (
    <div>
      <span className="mb-2 block text-sm font-medium text-slate-700">{label}</span>
      <div className="flex flex-wrap gap-2">
        {items.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium ${tagStyles}`}
          >
            {item}
            <button
              type="button"
              onClick={() => removeItem(index)}
              className="rounded-full p-0.5 transition hover:bg-black/10"
              aria-label={`Remove ${item}`}
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </span>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <input
          type="text"
          placeholder={placeholder}
          className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addItem(e.currentTarget.value);
              e.currentTarget.value = "";
            }
          }}
        />
        <button
          type="button"
          onClick={(e) => {
            const input = e.currentTarget.previousElementSibling as HTMLInputElement;
            addItem(input.value);
            input.value = "";
          }}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Add
        </button>
      </div>
    </div>
  );
}
