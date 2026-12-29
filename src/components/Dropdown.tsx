import { CaretDown, Check, MagnifyingGlass, X } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import {
  forwardRef,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { useDomTranslator, useLanguage } from "../shared/useI18n";

export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface DropdownProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "onChange"
> {
  id?: string;
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
}

const sizeClasses = {
  sm: "px-2.5 py-1.5 text-xs",
  md: "px-3 py-2 text-sm",
  lg: "px-4 py-2.5 text-base",
};

interface AnchorRect {
  top: number;
  bottom: number;
  left: number;
  right: number;
  width: number;
  viewportWidth: number;
  viewportHeight: number;
}

function measureAnchor(el: HTMLElement | null): AnchorRect {
  if (!el || typeof window === "undefined") {
    return {
      top: 0,
      bottom: 0,
      left: 12,
      right: 252,
      width: 240,
      viewportWidth: 1280,
      viewportHeight: 800,
    };
  }
  const rect = el.getBoundingClientRect();
  return {
    top: rect.top,
    bottom: rect.bottom,
    left: rect.left,
    right: rect.right,
    width: rect.width,
    viewportWidth: window.innerWidth,
    viewportHeight: window.innerHeight,
  };
}

const Dropdown = forwardRef<HTMLDivElement, DropdownProps>(
  (
    {
      id,
      options,
      value,
      onChange,
      size = "md",
      className = "",
      disabled = false,
      ...props
    },
    ref,
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(0);
    const { language } = useLanguage();
    const [anchor, setAnchor] = useState<AnchorRect>(() => ({
      top: 0,
      bottom: 0,
      left: 12,
      right: 252,
      width: 240,
      viewportWidth: 1280,
      viewportHeight: 800,
    }));
    const containerRef = useRef<HTMLDivElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const searchRef = useRef<HTMLInputElement>(null);
    useDomTranslator(containerRef, language, value);
    useDomTranslator(menuRef, language, isOpen ? `open-${query}` : "closed");
    const internalId = useId();
    const dropdownId = id || internalId;
    const isCombobox = options.length > 8;
    const selectedOption = options.find((o) => o.value === value);

    const filteredOptions = useMemo(() => {
      const q = query.trim().toLowerCase();
      if (!isCombobox || !q) return options;
      return options.filter(
        (opt) =>
          opt.label.toLowerCase().includes(q) ||
          opt.value.toLowerCase().includes(q),
      );
    }, [options, query, isCombobox]);

    useEffect(() => {
      if (isOpen && isCombobox) {
        const frame = requestAnimationFrame(() => {
          searchRef.current?.focus();
        });
        return () => cancelAnimationFrame(frame);
      }
    }, [isOpen, isCombobox]);

    useEffect(() => {
      const closeMenu = () => {
        setIsOpen(false);
        setQuery("");
        setActiveIndex(0);
      };

      const handleClickOutside = (event: MouseEvent | TouchEvent) => {
        const target = event.target as Node;
        const inTrigger = containerRef.current?.contains(target);
        const inMenu = menuRef.current?.contains(target);
        if (!inTrigger && !inMenu) {
          closeMenu();
        }
      };

      const handleCloseOthers = (e: Event) => {
        const customEvent = e as CustomEvent;
        if (customEvent.detail.id !== dropdownId) {
          closeMenu();
        }
      };

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          closeMenu();
        }
      };

      const handleReposition = () => {
        setAnchor(measureAnchor(containerRef.current));
      };

      if (isOpen) {
        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("touchstart", handleClickOutside, {
          passive: true,
        });
        document.addEventListener("keydown", handleKeyDown);
        window.addEventListener("fare-dropdown-open", handleCloseOthers);
        window.addEventListener("resize", handleReposition);
        window.addEventListener("scroll", handleReposition, { passive: true });
      }

      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
        document.removeEventListener("touchstart", handleClickOutside);
        document.removeEventListener("keydown", handleKeyDown);
        window.removeEventListener("fare-dropdown-open", handleCloseOthers);
        window.removeEventListener("resize", handleReposition);
        window.removeEventListener("scroll", handleReposition);
      };
    }, [isOpen, dropdownId]);

    const toggleOpen = (e: React.MouseEvent | React.TouchEvent) => {
      if (disabled) return;
      e.stopPropagation();
      const nextState = !isOpen;
      setQuery("");
      setActiveIndex(0);
      if (nextState) {
        setAnchor(measureAnchor(containerRef.current));
        window.dispatchEvent(
          new CustomEvent("fare-dropdown-open", {
            detail: { id: dropdownId },
          }),
        );
      }
      setIsOpen(nextState);
    };

    const handleSearchKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
      if (filteredOptions.length === 0) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % filteredOptions.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex(
          (prev) =>
            (prev - 1 + filteredOptions.length) % filteredOptions.length,
        );
      } else if (e.key === "Enter") {
        e.preventDefault();
        const chosen = filteredOptions[activeIndex] ?? filteredOptions[0];
        if (chosen && !chosen.disabled) {
          onChange(chosen.value);
          setQuery("");
          setActiveIndex(0);
          setIsOpen(false);
        }
      }
    };

    const isMobile = anchor.viewportWidth < 640;
    const isTablet = anchor.viewportWidth >= 640 && anchor.viewportWidth < 960;
    const cols = 1;

    const preferredWidth = isMobile
      ? Math.min(300, anchor.viewportWidth - 24)
      : Math.max(anchor.width, 264);
    const menuWidth = Math.min(preferredWidth, anchor.viewportWidth - 24);
    const rightOffset = isMobile
      ? 12
      : Math.max(
          12,
          Math.min(
            anchor.viewportWidth - anchor.right,
            anchor.viewportWidth - menuWidth - 12,
          ),
        );

    const rows = Math.max(1, filteredOptions.length);
    const estHeight =
      (isCombobox ? 52 : 0) +
      (isMobile ? 40 : isTablet ? 36 : 8) +
      rows * 34 +
      16;
    const spaceBelow = anchor.viewportHeight - anchor.bottom - 12;
    const spaceAbove = anchor.top - 12;
    const openUp = spaceBelow < estHeight && spaceAbove > spaceBelow;
    const topPos = openUp
      ? Math.max(12, anchor.top - estHeight - 8)
      : Math.min(
          anchor.bottom + 8,
          Math.max(12, anchor.viewportHeight - estHeight - 12),
        );

    const portalMenu =
      typeof document !== "undefined"
        ? createPortal(
            <AnimatePresence>
              {isOpen && (
                <div
                  ref={menuRef}
                  style={{
                    position: "fixed",
                    inset: 0,
                    zIndex: 99999,
                    pointerEvents: "none",
                  }}
                >
                  <motion.div
                    role="listbox"
                    aria-label="Select Page View"
                    initial={{ opacity: 0, y: openUp ? 6 : -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: openUp ? 6 : -6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      position: "fixed",
                      top: topPos,
                      right: rightOffset,
                      width: menuWidth,
                      background: "rgba(255, 255, 255, 0.98)",
                      backdropFilter: "blur(18px)",
                      WebkitBackdropFilter: "blur(18px)",
                      borderRadius: 8,
                      border: "1px solid rgba(10, 61, 55, 0.14)",
                      boxShadow: "0 14px 32px -16px rgba(6, 38, 34, 0.22)",
                      pointerEvents: "auto",
                      overflow: "visible",
                      fontFamily:
                        "'Figtree', 'Noto Sans Telugu', 'Noto Sans Devanagari', system-ui, sans-serif",
                    }}
                  >
                    {(isMobile || isTablet) && (
                      <div className="px-3.5 py-2 border-b border-[#0A3D37]/10 bg-[#FBF9F4] rounded-t-[8px] flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-widest text-[#966E1B]">
                          Switch Page View
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-[#3F484A]">
                            {filteredOptions.length} views
                          </span>
                          <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            aria-label="Close view menu"
                            className="w-6 h-6 rounded-full bg-[#F4F0E5] text-[#0A3D37] flex items-center justify-center cursor-pointer"
                          >
                            <X size={13} weight="bold" />
                          </button>
                        </div>
                      </div>
                    )}

                    {isCombobox && (
                      <div className="px-2.5 pt-2.5 pb-1.5 border-b border-[#0A3D37]/10">
                        <div className="relative flex items-center">
                          <MagnifyingGlass
                            size={15}
                            weight="bold"
                            className="absolute left-3 text-[#3F484A] pointer-events-none"
                          />
                          <input
                            ref={searchRef}
                            type="text"
                            role="combobox"
                            aria-expanded={isOpen}
                            aria-controls={`${dropdownId}-list`}
                            aria-label="Search options"
                            value={query}
                            onChange={(e) => {
                              setQuery(e.target.value);
                              setActiveIndex(0);
                            }}
                            onKeyDown={handleSearchKeyDown}
                            placeholder="Search views..."
                            className="w-full h-9 pl-8 pr-8 rounded-[8px] bg-[#FBF9F4] border border-[#0A3D37]/14 text-[13.5px] font-medium text-[#0A3D37] placeholder:text-[#5E7471] focus:outline-none focus:border-[#0A3D37]"
                          />
                          {query && (
                            <button
                              type="button"
                              aria-label="Clear search"
                              onClick={() => {
                                setQuery("");
                                setActiveIndex(0);
                                searchRef.current?.focus();
                              }}
                              className="absolute right-2 w-5 h-5 rounded-full bg-[#E7DFCC] text-[#0A3D37] flex items-center justify-center cursor-pointer"
                            >
                              <X size={11} weight="bold" />
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    <ul
                      id={`${dropdownId}-list`}
                      style={{
                        display: "grid",
                        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                        gap: 2,
                        padding: 6,
                        margin: 0,
                        listStyle: "none",
                      }}
                    >
                      {filteredOptions.length === 0 ? (
                        <li
                          style={{
                            gridColumn: "1 / -1",
                            padding: "12px 10px",
                            textAlign: "center",
                            fontSize: 13.5,
                            color: "#5E7471",
                            fontWeight: 500,
                          }}
                        >
                          No matches found
                        </li>
                      ) : (
                        filteredOptions.map((opt, idx) => {
                          const isSelected = opt.value === value;
                          const isHighlighted =
                            isCombobox && idx === activeIndex && !isSelected;
                          return (
                            <li
                              key={opt.value}
                              role="option"
                              aria-selected={isSelected}
                              onMouseEnter={() => setActiveIndex(idx)}
                              onClick={() => {
                                if (!opt.disabled) {
                                  onChange(opt.value);
                                  setIsOpen(false);
                                }
                              }}
                              className={`flex items-center justify-between gap-2 px-3 py-2 rounded-[4px] text-[13.5px] font-medium cursor-pointer transition-colors duration-150 ${
                                opt.disabled
                                  ? "opacity-50 cursor-not-allowed"
                                  : ""
                              } ${
                                isSelected
                                  ? "bg-[#0A3D37] text-[#FBF9F4] font-semibold"
                                  : isHighlighted
                                    ? "bg-[#F4F0E5] text-[#0A3D37]"
                                    : "text-[#0A3D37] hover:bg-[#F4F0E5]"
                              }`}
                            >
                              <span className="truncate leading-snug">
                                {opt.label}
                              </span>
                              {isSelected && (
                                <Check
                                  size={14}
                                  weight="bold"
                                  className="shrink-0 text-[#E6C258]"
                                />
                              )}
                            </li>
                          );
                        })
                      )}
                    </ul>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>,
            document.body,
          )
        : null;

    return (
      <div
        className={`relative block w-full ${className}`}
        ref={(node) => {
          containerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        {...props}
      >
        <button
          type="button"
          id={dropdownId}
          disabled={disabled}
          onClick={toggleOpen}
          className={`
            w-full min-w-0 flex items-center justify-between gap-2
            ${sizeClasses[size]}
            bg-white
            border rounded-[8px] font-semibold text-[#0A3D37]
            transition-all duration-200 cursor-pointer
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A3D37]/15 focus-visible:border-[#0A3D37]
            disabled:opacity-50 disabled:cursor-not-allowed
            ${isOpen ? "border-[#0A3D37]/50 ring-2 ring-[#0A3D37]/10" : "border-[#0A3D37]/12 hover:border-[#0A3D37]/28"}
          `}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          <span className="truncate min-w-0 text-left">
            {selectedOption?.label || "Select..."}
          </span>
          <CaretDown
            size={15}
            weight="bold"
            className={`transition-transform duration-200 shrink-0 ${isOpen ? "rotate-180 text-[#966E1B]" : "text-[#3F484A]"}`}
          />
        </button>
        {portalMenu}
      </div>
    );
  },
);

Dropdown.displayName = "Dropdown";

export default Dropdown;
