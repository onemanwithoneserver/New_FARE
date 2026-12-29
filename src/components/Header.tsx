import { Monitor, Smartphone, Tablet, X } from "lucide-react";
import { useRef } from "react";
import { useDomTranslator, useLanguage } from "../shared/useI18n";
import Dropdown from "./Dropdown";
export type ViewMode = "desktop" | "tablet" | "mobile";
const viewModes = [
  { mode: "desktop", label: "Desktop", Icon: Monitor },
  { mode: "tablet", label: "Tablet", Icon: Tablet },
  { mode: "mobile", label: "Mobile", Icon: Smartphone },
] as const;
interface HeaderProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  view: string;
  onViewChange: (view: string) => void;
  onClose?: () => void;
}
export default function Header({
  viewMode,
  onViewModeChange,
  view,
  onViewChange,
  onClose,
}: HeaderProps) {
  const { language } = useLanguage();
  const barRef = useRef<HTMLElement>(null);
  useDomTranslator(barRef, language);
  const dropdownOptions = [
    { value: "home", label: "Home" },
    { value: "fare-real-estate-manage", label: "FARE: Real Estate Manage" },
    { value: "find-a-job", label: "Find a Job" },
    { value: "find-freelance-work", label: "Find Freelance Work" },
    { value: "learn", label: "Learn" },
    { value: "practice", label: "Practice" },
    { value: "trainers", label: "FARE for Trainers" },
    { value: "contact-us", label: "Contact Us" },
    { value: "hire-an-employee", label: "Hire an Employee" },
    { value: "hire-a-channel-partner", label: "Hire a Channel Partner" },
    { value: "improve-team-performance", label: "Improve Team Performance" },
    { value: "hire-associates-leads", label: "Hire Associates & Leads" },
  ];
  return (
    <header ref={barRef} className="h-[60px] bg-[#FBF9F4]/95 backdrop-blur-md border-b border-[#0A3D37]/12 px-3 sm:px-4 md:px-6 flex items-center justify-between shrink-0 shadow-[0_1px_12px_-6px_rgba(6,38,34,0.16)] relative z-[200] gap-2 sm:gap-4 pointer-events-auto">
      <div className="flex items-center gap-3 md:gap-6 shrink-0" data-no-translate="true">
        <div className="flex items-center gap-2 text-[#0A3D37] font-black text-lg md:text-xl tracking-wide">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#E6C258] ring-2 ring-[#0A3D37]/15" />
          <span>FARE</span>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <div role="group" aria-label="Preview device" className="flex bg-[#F4F0E5] p-0.5 md:p-1 rounded-[8px] border border-[#0A3D37]/12 shadow-inner">
          {viewModes.map(({ mode, label, Icon }) => (
            <button
              key={mode}
              type="button"
              onClick={() => onViewModeChange(mode)}
              title={`${label} View`}
              aria-label={`${label} View`}
              aria-pressed={viewMode === mode}
              className={`flex items-center gap-1.5 px-2 sm:px-3 lg:px-5 py-1 md:py-1.5 rounded-[4px] text-xs md:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                viewMode === mode
                  ? "bg-[#0A3D37] text-[#FBF9F4] shadow-sm"
                  : "text-[#3F484A] hover:text-[#0A3D37] hover:bg-white/75"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="hidden lg:inline">{label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2 sm:gap-3 md:gap-4 min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[10px] font-bold tracking-widest text-[#966E1B] uppercase hidden md:block">
            View
          </span>
          <div className="w-[136px] min-[420px]:w-[172px] md:w-[216px] xl:w-[250px] min-w-0">
            <Dropdown
              options={dropdownOptions}
              value={view}
              onChange={onViewChange}
              size="sm"
              className="w-full"
            />
          </div>
        </div>
        <button
          onClick={onClose}
          title="Close header (Press Ctrl+M to reopen)"
          aria-label="Close header"
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-[8px] border border-[#0A3D37]/15 bg-white text-[#3F484A] hover:text-[#0A3D37] hover:border-[#E6C258] hover:bg-[#FAF6EC] flex items-center justify-center shadow-sm cursor-pointer shrink-0 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-300 ease-out"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>
    </header>
  );
}
