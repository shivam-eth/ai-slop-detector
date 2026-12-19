"use client";
// data-table. Purpose, content, states and a11y notes: ../html/data-table.html
// For row selection and bulk actions, use BulkList (bulk-action-bar).
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowUp, Ellipsis } from "lucide-react";

export type Column<T> = {
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  /** Return a string or number to make the column sortable. */
  sortValue?: (row: T) => string | number;
  numeric?: boolean;
  /** Full text for truncated cells, shown on hover and focus. */
  title?: (row: T) => string;
};

export type RowAction<T> = { label: string; run: (row: T) => void; danger?: boolean };
type Dir = "ascending" | "descending";

export function DataTable<T extends { id: string }>({
  rows,
  columns,
  actions,
  rowLabel,
  initialSort,
  state = "ready",
  empty,
  loading,
  error,
  label,
}: {
  /** Names the table for screen readers: "Invoices". */
  label: string;
  rows: T[];
  columns: Column<T>[];
  actions?: RowAction<T>[];
  /** Names the row for its menu button: (row) => row.number */
  rowLabel: (row: T) => string;
  initialSort?: { key: string; dir: Dir };
  state?: "ready" | "loading" | "error";
  /** Rendered when there are no rows: EmptyState or NoResults. */
  empty: ReactNode;
  /** Rendered while loading: SkeletonRows. Required only if state can be "loading". */
  loading?: ReactNode;
  /** Rendered on failure: what failed and a Retry. Required only if state can be "error". */
  error?: ReactNode;
}) {
  const [sort, setSort] = useState(initialSort);
  const [menu, setMenu] = useState<{ id: string; top: number; right: number } | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const owner = useRef<HTMLButtonElement | null>(null);

  const sorted = useMemo(() => {
    const col = columns.find((c) => c.key === sort?.key);
    if (!col?.sortValue || !sort) return rows;
    const v = col.sortValue;
    return [...rows].sort((a, b) => {
      const x = v(a), y = v(b);
      const c = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y));
      return sort.dir === "ascending" ? c : -c;
    });
  }, [rows, columns, sort]);

  const wrap = useRef<HTMLDivElement>(null);
  // If the action removed the row, focus the table instead of dropping it on the page.
  const close = (refocus: boolean) => {
    setMenu(null);
    if (!refocus) return;
    requestAnimationFrame(() => (owner.current?.isConnected ? owner.current.focus() : wrap.current?.focus()));
  };

  useEffect(() => {
    if (!menu) return;
    menuRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const outside = (e: MouseEvent) => { if (!menuRef.current?.contains(e.target as Node) && e.target !== owner.current) setMenu(null); };
    // Follow the trigger when the page scrolls or resizes; close if it leaves the screen.
    const follow = () => {
      const b = owner.current?.getBoundingClientRect();
      if (!b || b.bottom < 0 || b.top > window.innerHeight) return setMenu(null);
      setMenu((m) => (m ? { ...m, top: b.bottom + 4, right: window.innerWidth - b.right } : m));
    };
    document.addEventListener("mousedown", outside);
    window.addEventListener("scroll", follow, true);
    window.addEventListener("resize", follow);
    return () => { document.removeEventListener("mousedown", outside); window.removeEventListener("scroll", follow, true); window.removeEventListener("resize", follow); };
  }, [menu?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const menuKeys = (e: KeyboardEvent) => {
    const items = [...(menuRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? [])];
    const i = items.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === "Escape") { e.preventDefault(); close(true); return; }
    if (e.key === "Tab") { close(false); return; }
    const k = ({ ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: items.length - 1 } as Record<string, number>)[e.key];
    if (k === undefined) return;
    e.preventDefault();
    items[(k + items.length) % items.length]?.focus();
  };

  if (state === "loading") return <>{loading}</>;
  if (state === "error") return <>{error}</>;
  if (!rows.length) return <>{empty}</>;
  const menuRow = menu ? rows.find((r) => r.id === menu.id) : undefined;

  return (
    <div ref={wrap} tabIndex={-1} aria-label={label} className="overflow-auto rounded-lg border border-border bg-card text-sm font-medium text-foreground outline-none">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            {columns.map((c) => {
              const active = sort?.key === c.key;
              return (
                <th
                  key={c.key}
                  scope="col"
                  aria-sort={active ? sort.dir : undefined}
                  className={`sticky top-0 z-[1] h-11 whitespace-nowrap bg-card px-3 font-medium text-muted-foreground first:pl-4 ${c.numeric ? "text-right" : "text-left"}`}
                >
                  {c.sortValue ? (
                    <button
                      type="button"
                      onClick={() => setSort({ key: c.key, dir: active && sort.dir === "ascending" ? "descending" : "ascending" })}
                      className={`inline-flex items-center gap-1 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${c.numeric ? "flex-row-reverse" : ""} ${active ? "text-foreground" : ""}`}
                    >
                      {c.header}
                      <ArrowUp aria-hidden className={`size-3 transition-transform ${active ? "opacity-100" : "opacity-0"} ${active && sort.dir === "descending" ? "rotate-180" : ""}`} />
                    </button>
                  ) : c.header}
                </th>
              );
            })}
            {actions && <th scope="col" className="sticky top-0 w-10 bg-card"><span className="sr-only">Actions</span></th>}
          </tr>
        </thead>
        <tbody>
          {sorted.map((r) => (
            <tr key={r.id} className="border-t border-border hover:bg-muted">
              {columns.map((c) => (
                <td key={c.key} className={`h-14 whitespace-nowrap px-3 first:pl-4 ${c.numeric ? "text-right tabular-nums" : ""}`}>
                  {/* Truncation lives on a block inside the cell; a td ignores max-width. */}
                  <div className="max-w-56 truncate" title={c.title?.(r)}>{c.cell(r)}</div>
                </td>
              ))}
              {actions && (
                <td className="w-10 pr-2">
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={menu?.id === r.id}
                    aria-label={`Actions for ${rowLabel(r)}`}
                    onClick={(e) => {
                      if (menu?.id === r.id) return close(true);
                      owner.current = e.currentTarget;
                      const b = e.currentTarget.getBoundingClientRect();
                      setMenu({ id: r.id, top: b.bottom + 4, right: window.innerWidth - b.right });
                    }}
                    className="grid size-8 place-items-center rounded-sm text-muted-foreground hover:bg-background hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <Ellipsis className="size-4" aria-hidden />
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {menu && menuRow && actions && (
        // Fixed to the viewport, so the table's scroll box never clips it.
        <div
          ref={menuRef}
          role="menu"
          aria-label={`Actions for ${rowLabel(menuRow)}`}
          onKeyDown={menuKeys}
          style={{ top: Math.min(menu.top, window.innerHeight - 8 - 40 * actions.length), right: menu.right }}
          className="fixed z-50 grid min-w-40 rounded-md border border-border bg-card p-1 shadow-lg"
        >
          {actions.map((a) => (
            <button
              key={a.label}
              role="menuitem"
              type="button"
              tabIndex={-1}
              onClick={() => { a.run(menuRow); close(true); }}
              className={`h-8 rounded-sm px-2 text-left hover:bg-muted focus-visible:bg-muted focus-visible:outline-none ${a.danger ? "text-destructive" : ""}`}
            >
              {a.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
