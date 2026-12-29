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
import { useAnchoredPortal } from "../shared/useAnchoredPortal";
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
    const [viewportWidth, setViewportWidth] = useState(() =>
      typeof window !== "undefined" ? window.innerWidth : 1280,
    );
    const containerRef = useRef<HTMLDivElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const posRef = useRef<HTMLDivElement>(null);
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

      const handleResize = () => {
        setViewportWidth(window.innerWidth);
      };

      if (isOpen) {
        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("touchstart", handleClickOutside, {
          passive: true,
        });
        document.addEventListener("keydown", handleKeyDown);
        window.addEventListener("fare-dropdown-open", handleCloseOthers);
        window.addEventListener("resize", handleResize);
      }

      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
        document.removeEventListener("touchstart", handleClickOutside);
        document.removeEventListener("keydown", handleKeyDown);
        window.removeEventListener("fare-dropdown-open", handleCloseOthers);
        window.removeEventListener("resize", handleResize);
      };
    }, [isOpen, dropdownId]);

    const toggleOpen = (e: React.MouseEvent | React.TouchEvent) => {
      if (disabled) return;
      e.stopPropagation();
      const nextState = !isOpen;
      setQuery("");
      setActiveIndex(0);
      if (nextState) {
        setViewportWidth(window.innerWidth);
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

    const isMobile = viewportWidth < 640;
    const isTablet = viewportWidth >= 640 && viewportWidth < 960;
    const cols = 1;

    const rows = Math.max(1, filteredOptions.length);
    const estHeight =
      (isCombobox ? 52 : 0) +
      (isMobile ? 40 : isTablet ? 36 : 8) +
      rows * 34 +
      16;

    useAnchoredPortal({
      open: isOpen,
      anchorRef: containerRef,
      posRef,
      clipRef: menuRef,
      minWidth: isMobile ? 280 : 264,
      maxWidth: isMobile ? 300 : undefined,
      align: "right",
      gapY: 8,
      estHeight,
      clipToScroller: false,
      layoutKey: `${filteredOptions.length}-${viewportWidth}-${isCombobox ? 1 : 0}`,
    });

    const portalMenu =
      typeof document !== "undefined"
        ? createPortal(
            <AnimatePresence>
              {isOpen && (
                <div
                  ref={menuRef}
                  className="fixed inset-0 z-[99999] pointer-events-none"
                >
                  <div
                    ref={posRef}
                    className="fixed top-0 left-[12px] z-[99999] pointer-events-auto"
                  >
                    <motion.div
                      role="listbox"
                      aria-label="Select Page View"
                      initial={{ opacity: 0, y: -4, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full bg-[rgba(255,255,255,0.98)] [backdrop-filter:blur(18px)] [-webkit-backdrop-filter:blur(18px)] rounded-[8px] [border:1px_solid_rgba(10,61,55,0.14)] shadow-[0_14px_32px_-16px_rgba(6,38,34,0.22)] overflow-visible [font-family:'Figtree','Noto_Sans_Telugu','Noto_Sans_Devanagari',system-ui,sans-serif]"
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
                      className="grid gap-[2px] p-[6px] m-0 list-none" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
                    >
                      {filteredOptions.length === 0 ? (
                        <li
                          className="col-span-full py-[12px] px-[10px] text-center text-[13.5px] text-[#5E7471] font-medium"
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
