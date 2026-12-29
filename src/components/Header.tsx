import { Monitor, Smartphone, Tablet, X } from "lucide-react";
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
const enabledViews = new Set([
  "home",
  "fare-real-estate-manage",
  "find-a-job",
  "find-freelance-work",
  "learn",
  "practice",
  "trainers",
  "contact-us",
  "hire-an-employee",
  "hire-a-channel-partner",
  "hire-associates-leads",
  "improve-team-performance",
]);
export default function Header({
  viewMode,
  onViewModeChange,
  view,
  onViewChange,
  onClose,
}: HeaderProps) {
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
    { value: "yardstack-registration-hire-re-advisors", label: "YardStack Registration" },
    { value: "re-companies", label: "Residential & Commercial" },
    { value: "open-plots", label: "Open Plots" },
    { value: "fare-knowledge-bank", label: "Knowledge Bank" },
    { value: "fare-mocks", label: "Mocks" },
    { value: "fare-live-mocks", label: "Live Mocks" },
    { value: "choose-your-expert", label: "Choose Your Expert" },
    { value: "fare-for-students-freshers", label: "Students & Freshers" },
    { value: "fare-for-employees", label: "Employees" },
    { value: "fare-for-freelancers-open-plot", label: "Freelancers - Open Plot" },
    { value: "fare-for-freelancers-residential", label: "Freelancers - Residential" },
    { value: "fare-for-career-switchers", label: "Career Switchers" },
    { value: "trainer-directory", label: "Trainer Directory" },
    { value: "courses", label: "Courses" },
  ].map((option) => ({ ...option, disabled: !enabledViews.has(option.value) }));
  return (
    <header className="h-[60px] bg-white border-b border-[#e2e8f0] px-3 sm:px-4 md:px-6 flex items-center justify-between shrink-0 shadow-sm relative z-[100] gap-2 sm:gap-4 pointer-events-auto">
      <div className="flex items-center gap-3 md:gap-6 shrink-0">
        <div className="text-[#1e293b] font-black text-lg md:text-xl tracking-wide">
          FARE
        </div>
      </div>
      <div className="flex items-center justify-center">
        <div role="group" aria-label="Preview device" className="flex bg-[#f8fafc] p-0.5 md:p-1 rounded-[4px] border border-[#e2e8f0] shadow-sm">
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
                  ? "bg-[#1e293b] text-white shadow-md"
                  : "text-[#64748b] hover:text-[#0f172a] hover:bg-[#f1f5f9]"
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
          <span className="text-[10px] font-bold tracking-widest text-[#94a3b8] uppercase hidden md:block">
            View
          </span>
          <div className="w-[96px] min-[420px]:w-[150px] md:w-[200px] xl:w-[240px] min-w-0">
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
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-[8px] border border-[#e2e8f0] text-[#64748b] hover:text-[#0f172a] hover:bg-[#f8fafc] transition-all flex items-center justify-center shadow-sm cursor-pointer shrink-0 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-300 ease-out"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>
    </header>
  );
}
