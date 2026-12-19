"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { Search, Loader2, X, ChevronRight, User, Calendar, ShieldCheck, Clock } from "lucide-react";

/**
 * Custom hook to debounce a search query or input state.
 */
export function useDebounce<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}

/**
 * Props for the generic PredictiveSearch component.
 */
export interface PredictiveSearchProps<T extends Record<string, any>> {
  /** Array of items to filter through */
  data: T[];
  /** Keys within each object to search across (supports dot notation like 'client.name') */
  searchKeys: (keyof T | string)[];
  /** Callback fired when a user selects a result via click or Enter key */
  onSelect: (item: T) => void;
  /** Placeholder text for input */
  placeholder?: string;
  /** Primary label key to display as the main item header if custom renderer is omitted */
  labelKey?: keyof T | string;
  /** Secondary subtitle key to display underneath main label */
  subtitleKey?: keyof T | string;
  /** Category badge or tag key */
  categoryKey?: keyof T | string;
  /** Optional custom container class name */
  className?: string;
  /** Maximum number of suggestions to show */
  maxResults?: number;
  /** Optional custom item renderer for rich suggestions */
  customRenderResult?: (item: T, query: string, isFocused: boolean) => React.ReactNode;
}

/**
 * Helper function to safely extract nested property values using string paths (e.g. "client.name").
 */
function getNestedValue(obj: any, path: string): string {
  if (!obj) return "";
  const parts = path.split(".");
  let current = obj;
  for (const part of parts) {
    if (current === null || current === undefined) return "";
    current = current[part];
  }
  return current ? String(current) : "";
}

/**
 * Highlights matching substrings in text with `text-cyan-400 font-black`.
 */
export function HighlightMatch({ text, query }: { text: string; query: string }) {
  if (!query || !text) {
    return <span>{text}</span>;
  }

  // Escape special regex characters
  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escapedQuery})`, "gi");
  const parts = text.split(regex);

  return (
    <span>
      {parts.map((part, idx) => {
        const isMatch = part.toLowerCase() === query.toLowerCase();
        return isMatch ? (
          <span key={idx} className="text-cyan-400 font-black underline decoration-cyan-400/40">
            {part}
          </span>
        ) : (
          <span key={idx}>{part}</span>
        );
      })}
    </span>
  );
}

/**
 * `<PredictiveSearch />` - Pro-Dark Glassmorphism 2.0 Auto-Suggest Component
 * Designed for DirectCare Hub Auditors & Self-Managers.
 */
export function PredictiveSearch<T extends Record<string, any>>({
  data,
  searchKeys,
  onSelect,
  placeholder = "Search clients, employers, past shifts...",
  labelKey,
  subtitleKey,
  categoryKey,
  className = "",
  maxResults = 8,
  customRenderResult
}: PredictiveSearchProps<T>) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [isCalculating, setIsCalculating] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Debounce the query with 300ms delay
  const debouncedQuery = useDebounce(query, 300);

  // Indicate calculation state when input changes
  useEffect(() => {
    if (query.trim().length > 0 && query !== debouncedQuery) {
      setIsCalculating(true);
    } else {
      setIsCalculating(false);
    }
  }, [query, debouncedQuery]);

  // Fuzzy / Partial search algorithm across specified keys
  const filteredResults = useMemo(() => {
    const trimmed = debouncedQuery.trim().toLowerCase();
    if (!trimmed) return [];

    // Split search query into tokens for multi-word fuzzy matching (e.g. "luc valade")
    const tokens = trimmed.split(/\s+/).filter(Boolean);

    return data
      .filter((item) => {
        // Concatenate all search key values for this item
        const searchableText = searchKeys
          .map((key) => getNestedValue(item, String(key)))
          .join(" ")
          .toLowerCase();

        // Every token in the query must match somewhere in the searchable text
        return tokens.every((token) => searchableText.includes(token));
      })
      .slice(0, maxResults);
  }, [data, searchKeys, debouncedQuery, maxResults]);

  // Reset focus index when results change
  useEffect(() => {
    setFocusedIndex(-1);
  }, [filteredResults]);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard navigation handler
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || filteredResults.length === 0) {
      if (e.key === "ArrowDown" && filteredResults.length > 0) {
        setIsOpen(true);
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setFocusedIndex((prev) => (prev < filteredResults.length - 1 ? prev + 1 : 0));
        break;

      case "ArrowUp":
        e.preventDefault();
        setFocusedIndex((prev) => (prev > 0 ? prev - 1 : filteredResults.length - 1));
        break;

      case "Enter":
        e.preventDefault();
        if (focusedIndex >= 0 && focusedIndex < filteredResults.length) {
          handleSelect(filteredResults[focusedIndex]);
        } else if (filteredResults.length > 0) {
          handleSelect(filteredResults[0]);
        }
        break;

      case "Escape":
        e.preventDefault();
        setIsOpen(false);
        inputRef.current?.blur();
        break;

      default:
        break;
    }
  };

  // Scroll focused item into view
  useEffect(() => {
    if (focusedIndex >= 0 && listRef.current) {
      const activeEl = listRef.current.children[focusedIndex] as HTMLElement;
      if (activeEl) {
        activeEl.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    }
  }, [focusedIndex]);

  const handleSelect = useCallback(
    (item: T) => {
      onSelect(item);
      setIsOpen(false);
      setQuery("");
    },
    [onSelect]
  );

  const handleClear = () => {
    setQuery("");
    setIsOpen(false);
    inputRef.current?.focus();
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {/* Search Input Container */}
      <div className="relative flex items-center">
        <div className="absolute left-3.5 pointer-events-none text-cyan-400/80">
          <Search className="w-4 h-4" />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => {
            if (query.trim().length > 0) setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-2.5 text-sm bg-black/40 backdrop-blur-md border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all shadow-inner"
          aria-expanded={isOpen}
          aria-autocomplete="list"
        />

        {/* Loading Spinner or Clear Button */}
        <div className="absolute right-3 flex items-center gap-1.5">
          {isCalculating ? (
            <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
          ) : query ? (
            <button
              type="button"
              onClick={handleClear}
              className="text-slate-400 hover:text-white transition-colors p-0.5 rounded-full hover:bg-white/10"
              title="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Auto-Suggest Dropdown Panel (Pro-Dark Glassmorphism 2.0) */}
      {isOpen && debouncedQuery.trim().length > 0 && (
        <div className="absolute left-0 right-0 top-full mt-2 z-50 bg-[#020617]/95 backdrop-blur-2xl border border-white/10 rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.85)] max-h-80 overflow-y-auto p-2 border-slate-800 transition-all duration-200">
          {filteredResults.length > 0 ? (
            <ul ref={listRef} className="space-y-1" role="listbox">
              {filteredResults.map((item, index) => {
                const isFocused = index === focusedIndex;

                if (customRenderResult) {
                  return (
                    <li
                      key={item.id || index}
                      role="option"
                      aria-selected={isFocused}
                      onClick={() => handleSelect(item)}
                      className={`cursor-pointer rounded-lg p-2.5 transition-all duration-150 border ${
                        isFocused
                          ? "bg-[#0224bb]/40 border-cyan-400/60 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                          : "border-transparent hover:bg-[#0224bb]/30 hover:border-cyan-400/50"
                      }`}
                    >
                      {customRenderResult(item, debouncedQuery, isFocused)}
                    </li>
                  );
                }

                // Default Row Renderer
                const displayLabel = labelKey
                  ? getNestedValue(item, String(labelKey))
                  : getNestedValue(item, String(searchKeys[0]));

                const displaySubtitle = subtitleKey
                  ? getNestedValue(item, String(subtitleKey))
                  : searchKeys[1]
                  ? getNestedValue(item, String(searchKeys[1]))
                  : "";

                const displayCategory = categoryKey
                  ? getNestedValue(item, String(categoryKey))
                  : "";

                return (
                  <li
                    key={item.id || index}
                    role="option"
                    aria-selected={isFocused}
                    onClick={() => handleSelect(item)}
                    className={`cursor-pointer px-3.5 py-2.5 rounded-lg border transition-all duration-150 flex items-center justify-between group ${
                      isFocused
                        ? "bg-[#0224bb]/40 border-cyan-400/60 text-white shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                        : "border-transparent hover:bg-[#0224bb]/30 hover:border-cyan-400/50 text-slate-200 hover:text-white"
                    }`}
                  >
                    <div className="flex flex-col gap-0.5 min-w-0 pr-2">
                      <div className="text-sm font-medium flex items-center gap-2 truncate">
                        <HighlightMatch text={displayLabel} query={debouncedQuery} />
                      </div>
                      {displaySubtitle && (
                        <div className="text-xs text-slate-400 truncate">
                          <HighlightMatch text={displaySubtitle} query={debouncedQuery} />
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {displayCategory && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 uppercase tracking-wider">
                          {displayCategory}
                        </span>
                      )}
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            // Empty State
            <div className="px-4 py-6 text-center text-slate-400 text-sm">
              <p className="font-medium text-slate-300">
                No results found for &quot;<span className="text-cyan-400 font-semibold">{debouncedQuery}</span>&quot;
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Try searching for client names, IDs, shift dates, or protocol codes.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default PredictiveSearch;
