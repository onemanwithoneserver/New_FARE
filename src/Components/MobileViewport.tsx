import React, { forwardRef, type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import type { ViewMode } from "./Header";
export interface MobileViewportProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Device to preview. `null` lets the page follow the window. */
  mode?: ViewMode | null;
}

/** Frame size for a preview mode inside the available space; frames wider than the space are scaled down. */
function frameSize(mode: ViewMode | null, space: { width: number; height: number }) {
  let width = space.width;
  if (mode === "mobile") width = Math.min(space.width, 430);
  if (mode === "tablet") width = 834;
  // Narrower than this the page would switch to its tablet layout.
  if (mode === "desktop" && space.width <= 1060) width = 1280;
  const scale = width > space.width ? space.width / width : 1;
  let height = space.height / scale;
  if (mode === "mobile") height = Math.min(height, 880);
  if (mode === "tablet") height = Math.min(height, 1112);
  return { width, height, scale };
}

const MobileViewport = forwardRef<HTMLDivElement, MobileViewportProps>(
  ({ children, mode = null, className = "", ...props }, forwardedRef) => {
    const location = useLocation();
    const stageRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const [space, setSpace] = useState({ width: 0, height: 0 });
    const setRef = (node: HTMLDivElement) => {
      scrollRef.current = node;
      if (typeof forwardedRef === "function") {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };
    useLayoutEffect(() => {
      const stage = stageRef.current;
      if (!stage) return;
      const update = () => setSpace({ width: stage.clientWidth, height: stage.clientHeight });
      update();
      const observer = new ResizeObserver(update);
      observer.observe(stage);
      return () => observer.disconnect();
    }, []);
    useEffect(() => {
      scrollRef.current?.scrollTo(0, 0);
    }, [location.pathname]);

    const framed = mode === "tablet" || mode === "mobile";
    const { width, height, scale } = frameSize(mode, space);
    const measured = space.width > 0;
    // The element tree is the same in every mode so the page keeps its state when switching.
    return (
      <div className={`h-full w-full box-border ${framed ? "bg-[#0f172a]/10 lg:p-6" : ""}`}>
        <div ref={stageRef} className="flex h-full w-full items-center justify-center overflow-hidden">
          <div
            className="relative shrink-0"
            style={measured ? { width: width * scale, height: height * scale } : { width: "100%", height: "100%" }}
          >
            <div
              ref={setRef}
              role="main"
              aria-label={mode ? `${mode} preview` : "Page"}
              className={`overflow-y-auto overflow-x-hidden overscroll-y-contain scrollbar-hide flex flex-col [&>*]:shrink-0 bg-fare-bg @container ${framed ? "lg:rounded-[4px] shadow-2xl" : ""} ${className}`}
              style={
                measured
                  ? { width, height, transform: scale < 1 ? `scale(${scale})` : undefined, transformOrigin: "top left" }
                  : { width: "100%", height: "100%" }
              }
              {...props}
            >
              {children}
            </div>
          </div>
        </div>
      </div>
    );
  },
);
MobileViewport.displayName = "MobileViewport";
export default MobileViewport;
