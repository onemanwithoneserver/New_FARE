import { Desktop, DeviceMobile, DeviceTablet, X } from "@phosphor-icons/react";
import { useRef } from "react";
import { useDomTranslator, useLanguage } from "../shared/useI18n";
import Dropdown from "./Dropdown";
export type ViewMode = "desktop" | "tablet" | "mobile";
const viewModes = [
  { mode: "desktop", label: "Desktop", Icon: Desktop },
  { mode: "tablet", label: "Tablet", Icon: DeviceTablet },
  { mode: "mobile", label: "Mobile", Icon: DeviceMobile },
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
    { value: "hire-a-trainer", label: "Hire a Trainer" },
    { value: "improve-team-performance", label: "Improve Team Performance" },
    { value: "hire-associates-leads", label: "Hire Associates & Leads" },
  ];
  return (
    <header ref={barRef} className="h-[58px] bg-[#FBF9F4]/95 backdrop-blur-md border-b border-[#0A3D37]/10 px-3 sm:px-4 md:px-6 flex items-center justify-between shrink-0 relative z-[200] gap-2 sm:gap-4 pointer-events-auto">
      <div className="flex items-center gap-3 md:gap-6 shrink-0" data-no-translate="true">
        <div className="flex items-center gap-2 text-[#0A3D37] font-black text-lg md:text-xl tracking-wide">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#E6C258]" />
          <span>FARE</span>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <div role="group" aria-label="Preview device" className="flex bg-[#F4F0E5] p-0.5 md:p-1 rounded-[8px] border border-transparent hover:border-[#0A3D37]/12 transition-colors">
          {viewModes.map(({ mode, label, Icon }) => (
            <button
              key={mode}
              type="button"
              onClick={() => onViewModeChange(mode)}
              title={`${label} View`}
              aria-label={`${label} View`}
              aria-pressed={viewMode === mode}
              className={`flex items-center gap-1.5 px-2 sm:px-3 lg:px-4 py-1 md:py-1.5 rounded-[4px] text-xs md:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                viewMode === mode
                  ? "bg-[#0A3D37] text-[#FBF9F4]"
                  : "text-[#3F484A] hover:text-[#0A3D37] hover:bg-white/80"
              }`}
            >
              <Icon size={16} weight="duotone" className="shrink-0" />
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
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-[8px] border border-transparent hover:border-[#0A3D37]/18 bg-[#F4F0E5]/70 text-[#3F484A] hover:text-[#0A3D37] hover:bg-white flex items-center justify-center cursor-pointer shrink-0 transition-all duration-200"
        >
          <X size={17} weight="bold" />
        </button>
      </div>
    </header>
  );
}
