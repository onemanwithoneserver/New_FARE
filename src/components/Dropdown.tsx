import { CaretDown, Check, X } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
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
  right: number;
  width: number;
  viewportWidth: number;
}

function measureAnchor(el: HTMLElement | null): AnchorRect {
  if (!el || typeof window === "undefined") {
    return { top: 0, bottom: 0, right: 16, width: 240, viewportWidth: 1280 };
  }
  const rect = el.getBoundingClientRect();
  return {
    top: rect.top,
    bottom: rect.bottom,
    right: rect.right,
    width: rect.width,
    viewportWidth: window.innerWidth,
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
    const { language } = useLanguage();
    const [anchor, setAnchor] = useState<AnchorRect>({
      top: 0,
      bottom: 0,
      right: 16,
      width: 240,
      viewportWidth: 1280,
    });
    const containerRef = useRef<HTMLDivElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    useDomTranslator(containerRef, language, value);
    useDomTranslator(menuRef, language, isOpen ? "open" : "closed");
    const internalId = useId();
    const dropdownId = id || internalId;
    const selectedOption = options.find((o) => o.value === value);

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent | TouchEvent) => {
        const target = event.target as Node;
        const inTrigger = containerRef.current?.contains(target);
        const inMenu = menuRef.current?.contains(target);
        if (!inTrigger && !inMenu) {
          setIsOpen(false);
        }
      };

      const handleCloseOthers = (e: Event) => {
        const customEvent = e as CustomEvent;
        if (customEvent.detail.id !== dropdownId) {
          setIsOpen(false);
        }
      };

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setIsOpen(false);
        }
      };

      const handleResize = () => {
        setAnchor(measureAnchor(containerRef.current));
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

    const isMobile = anchor.viewportWidth < 640;
    const isTablet = anchor.viewportWidth >= 640 && anchor.viewportWidth < 1024;
    const menuWidth = isTablet
      ? Math.min(480, anchor.viewportWidth - 24)
      : Math.min(Math.max(anchor.width, 280), anchor.viewportWidth - 24);
    const rightOffset = Math.max(
      12,
      Math.min(
        anchor.viewportWidth - anchor.right,
        anchor.viewportWidth - menuWidth - 12,
      ),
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
                  {isMobile ? (
                    <>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        onClick={() => setIsOpen(false)}
                        style={{
                          position: "fixed",
                          inset: 0,
                          background: "rgba(6, 38, 34, 0.48)",
                          backdropFilter: "blur(4px)",
                          pointerEvents: "auto",
                        }}
                      />
                      <motion.div
                        role="listbox"
                        aria-label="Select Page View"
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                          position: "fixed",
                          left: 0,
                          right: 0,
                          bottom: 0,
                          maxHeight: "78dvh",
                          background: "#FBF9F4",
                          borderTopLeftRadius: 8,
                          borderTopRightRadius: 8,
                          borderTop: "1px solid rgba(10, 61, 55, 0.12)",
                          boxShadow: "0 -10px 28px -16px rgba(6, 38, 34, 0.22)",
                          display: "flex",
                          flexDirection: "column",
                          pointerEvents: "auto",
                          overflow: "hidden",
                        }}
                      >
                        <div className="flex flex-col items-center pt-2.5 pb-2 px-4 border-b border-[#0A3D37]/10 bg-white/80">
                          <span className="w-10 h-1 rounded-full bg-[#0A3D37]/20 mb-2.5" />
                          <div className="w-full flex items-center justify-between">
                            <span className="text-xs font-bold uppercase tracking-widest text-[#966E1B]">
                              Select Page View
                            </span>
                            <button
                              type="button"
                              onClick={() => setIsOpen(false)}
                              aria-label="Close view menu"
                              className="w-8 h-8 rounded-full bg-[#F4F0E5] text-[#0A3D37] flex items-center justify-center cursor-pointer"
                            >
                              <X size={16} weight="bold" />
                            </button>
                          </div>
                        </div>
                        <ul className="overflow-y-auto px-3 py-2.5 space-y-1.5">
                          {options.map((opt) => {
                            const isSelected = opt.value === value;
                            return (
                              <li
                                key={opt.value}
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => {
                                  if (!opt.disabled) {
                                    onChange(opt.value);
                                    setIsOpen(false);
                                  }
                                }}
                                className={`flex items-center justify-between gap-3 px-4 py-3 rounded-[8px] text-[15px] font-semibold cursor-pointer transition-colors ${
                                  isSelected
                                    ? "bg-[#0A3D37] text-[#FBF9F4]"
                                    : "bg-white text-[#0A3D37] border border-transparent hover:border-[#0A3D37]/14 active:bg-[#F4F0E5]"
                                }`}
                              >
                                <span className="leading-snug">{opt.label}</span>
                                {isSelected && (
                                  <Check
                                    size={17}
                                    weight="bold"
                                    className="shrink-0 text-[#E6C258]"
                                  />
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      </motion.div>
                    </>
                  ) : (
                    <motion.div
                      role="listbox"
                      aria-label="Select Page View"
                      initial={{ opacity: 0, y: -8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        position: "fixed",
                        top: anchor.bottom + 8,
                        right: rightOffset,
                        width: menuWidth,
                        maxHeight: "70vh",
                        background: "rgba(255, 255, 255, 0.98)",
                        backdropFilter: "blur(18px)",
                        WebkitBackdropFilter: "blur(18px)",
                        borderRadius: 8,
                        border: "1px solid rgba(10, 61, 55, 0.14)",
                        boxShadow: "0 12px 28px -16px rgba(6, 38, 34, 0.18)",
                        overflowY: "auto",
                        pointerEvents: "auto",
                      }}
                    >
                      {isTablet && (
                        <div className="px-3.5 py-2.5 border-b border-[#0A3D37]/10 bg-[#FBF9F4] flex items-center justify-between">
                          <span className="text-[11px] font-bold uppercase tracking-widest text-[#966E1B]">
                            Switch Page View
                          </span>
                          <span className="text-xs font-medium text-[#3F484A]">
                            {options.length} views
                          </span>
                        </div>
                      )}
                      <ul
                        className={
                          isTablet
                            ? "grid grid-cols-2 gap-1.5 p-2.5"
                            : "py-1.5 px-1.5 space-y-0.5"
                        }
                      >
                        {options.map((opt) => {
                          const isSelected = opt.value === value;
                          return (
                            <li
                              key={opt.value}
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => {
                                if (!opt.disabled) {
                                  onChange(opt.value);
                                  setIsOpen(false);
                                }
                              }}
                              className={`flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-[4px] text-sm font-medium cursor-pointer transition-all duration-150 ${
                                opt.disabled
                                  ? "opacity-50 cursor-not-allowed"
                                  : ""
                              } ${
                                isSelected
                                  ? "bg-[#0A3D37] text-[#FBF9F4] font-semibold"
                                  : "text-[#0A3D37] hover:bg-[#F4F0E5]"
                              }`}
                            >
                              <span className="leading-snug">{opt.label}</span>
                              {isSelected && (
                                <Check
                                  size={15}
                                  weight="bold"
                                  className="shrink-0 text-[#E6C258]"
                                />
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </motion.div>
                  )}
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
