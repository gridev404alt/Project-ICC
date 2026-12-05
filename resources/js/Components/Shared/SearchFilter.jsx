import { Search, X } from "lucide-react";
import { Input } from "@Components/ui/input";
import { cn } from "@Lib/Utils";

/**
 * Komponen input pencarian reusable untuk halaman list (Outlet, Catalog, Blog).
 *
 * @param {object} props
 * @param {string} props.value
 * @param {(value: string) => void} props.onChange
 * @param {string} [props.placeholder="Cari..."]
 * @param {string} [props.clearLabel="Hapus pencarian"]
 * @param {string} [props.className]
 * @param {string} [props.inputClassName]
 */
export default function SearchFilter({
  value = "",
  onChange,
  placeholder = "Cari...",
  clearLabel = "Hapus pencarian",
  className,
  inputClassName,
}) {
  return (
    <div className={cn("relative w-full", className)}>
      <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className={cn(
          "h-9 w-full rounded-2xl border-border bg-card pr-9 pl-10 text-sm shadow-xs transition-colors focus-visible:border-primary/60 focus-visible:ring-primary/20 [&::-webkit-search-cancel-button]:hidden",
          inputClassName,
        )}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label={clearLabel}
          className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
