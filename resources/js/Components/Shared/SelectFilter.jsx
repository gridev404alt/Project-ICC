import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@Components/ui/select";
import { cn } from "@Lib/Utils";

/**
 * Komponen dropdown filter reusable untuk halaman list (Outlet, Catalog, Blog).
 * Mendukung array string (`["Jakarta"]`) maupun array objek (`[{ value, label }]`).
 *
 * @param {object} props
 * @param {string} [props.value="all"]
 * @param {(value: string) => void} props.onChange
 * @param {Array<string | { value: string, label: string }>} [props.options=[]]
 * @param {string} [props.placeholder="Filter"]
 * @param {string} [props.allLabel="Semua"]
 * @param {string} [props.className]
 * @param {string} [props.triggerClassName]
 */
export default function SelectFilter({
  value = "all",
  onChange,
  options = [],
  placeholder = "Filter",
  allLabel = "Semua",
  className,
  triggerClassName,
}) {
  const normalizedOptions = options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option,
  );

  return (
    <div className={cn("w-full", className)}>
      <Select value={value || "all"} onValueChange={onChange}>
        <SelectTrigger
          aria-label={placeholder}
          className={cn(
            "h-9! w-full rounded-2xl border-border bg-card px-3.5 text-sm shadow-xs transition-colors focus-visible:border-primary/60 focus-visible:ring-primary/20",
            triggerClassName,
          )}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent position="popper" align="start" className="rounded-sm p-1">
          <SelectItem value="all" className="rounded-sm">
            {allLabel}
          </SelectItem>
          {normalizedOptions.map((option) => (
            <SelectItem
              key={option.value}
              value={String(option.value)}
              className="rounded-sm"
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
