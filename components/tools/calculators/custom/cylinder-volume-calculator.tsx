"use client";

import { useState, useMemo } from "react";
import { calculateCylinder, cylinderUnits } from "../logic/cylinder-volume-calculator";

export default function CylinderVolumeCalculator() {
  const [radius, setRadius] = useState(5);
  const [height, setHeight] = useState(10);
  const [units, setUnits] = useState("inches");

  const calculated = useMemo(() => calculateCylinder(radius, height), [radius, height]);
  const results = { ...calculated, basePct: calculated.basePercent, lateralPct: calculated.lateralPercent };

  const unitInfo = cylinderUnits[units as keyof typeof cylinderUnits] || cylinderUnits.inches;

  const fmt = (v: number) =>
    v.toLocaleString(undefined, { maximumFractionDigits: 2 });

  return (
    <>
      {/* ── Main Tool Grid ── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-[24px] mb-[48px]">
        {/* ── Inputs Panel ── */}
        <div className="lg:col-span-5 space-y-[16px]">
          <div
            className="p-[24px] rounded-xl shadow-sm bg-white/70 dark:bg-surface-container/70 backdrop-blur-md border border-outline-variant/30"
          >
            <h3 className="text-[22px] leading-[28px] font-semibold mb-[24px] flex items-center gap-[8px]">
              <span className="material-symbols-outlined text-primary">
                straighten
              </span>
              Cylinder Dimensions
            </h3>
            <div className="space-y-[20px]">
              {/* Radius */}
              <div>
                <label className="block text-[14px] font-semibold text-on-surface-variant mb-[4px]">
                  Radius (r)
                </label>
                <input
                  className="w-full px-[16px] py-[16px] bg-surface-container-lowest border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  type="number"
                  min={0}
                  step="any"
                  placeholder="Enter radius"
                  value={radius}
                  onChange={(e) => setRadius(Number(e.target.value) || 0)}
                />
              </div>

              {/* Height */}
              <div>
                <label className="block text-[14px] font-semibold text-on-surface-variant mb-[4px]">
                  Height (h)
                </label>
                <input
                  className="w-full px-[16px] py-[16px] bg-surface-container-lowest border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  type="number"
                  min={0}
                  step="any"
                  placeholder="Enter height"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value) || 0)}
                />
              </div>

              {/* Units */}
              <div>
                <label className="block text-[14px] font-semibold text-on-surface-variant mb-[4px]">
                  Units
                </label>
                <select
                  className="w-full px-[16px] py-[16px] bg-surface-container-lowest border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all appearance-none"
                  value={units}
                  onChange={(e) => setUnits(e.target.value)}
                >
                  <option value="inches">Inches (in)</option>
                  <option value="cm">Centimeters (cm)</option>
                  <option value="meters">Meters (m)</option>
                  <option value="feet">Feet (ft)</option>
                  <option value="mm">Millimeters (mm)</option>
                </select>
              </div>

              <button className="w-full flex items-center justify-center gap-[8px] bg-primary text-on-primary hover:shadow-lg active:scale-95 transition-all px-[24px] py-[16px] rounded-xl font-semibold text-[14px] mt-[24px] shadow-sm">
                <span className="material-symbols-outlined">calculate</span>
                Recalculate Volume
              </button>
            </div>
          </div>

          {/* Formula Card */}
          <div
            className="p-[24px] rounded-xl shadow-sm bg-white/70 dark:bg-surface-container/70 backdrop-blur-md border border-outline-variant/30"
          >
            <h3 className="text-[14px] font-semibold text-primary uppercase tracking-wider mb-[16px]">
              The Formula
            </h3>
            <div className="bg-primary-container/10 p-[16px] rounded-lg mb-[16px] text-center">
              <code className="text-[48px] leading-[1.1] font-semibold tracking-tight text-primary">
                V = πr²h
              </code>
            </div>
            <p className="text-[12px] font-medium text-on-surface-variant">
              To calculate the volume of a cylinder, multiply the area of the
              base (πr²) by the height (h). This formula assumes a right
              circular cylinder.
            </p>
          </div>
        </div>

        {/* ── Results Panel ── */}
        <div className="lg:col-span-7 space-y-[16px]">
          <div
            className="rounded-xl overflow-hidden shadow-sm relative bg-white/70 dark:bg-surface-container/70 backdrop-blur-md border border-outline-variant/30"
          >
            {/* Background icon */}
            <div className="absolute top-0 right-0 p-[24px] opacity-10 pointer-events-none">
              <span
                className="material-symbols-outlined text-[120px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                database
              </span>
            </div>

            <div className="p-[24px] relative">
              <h3 className="text-[22px] leading-[28px] font-semibold mb-[16px]">
                Volume Result
              </h3>

              <div className="flex flex-col md:flex-row items-center gap-[24px]">
                {/* Volume Display */}
                <div className="flex-1 w-full">
                  <div className="text-[64px] font-extrabold text-primary leading-tight mb-[4px]">
                    {fmt(results.volume)}
                  </div>
                  <div className="text-[14px] font-medium text-on-surface-variant mb-[24px]">
                    {unitInfo.label}
                  </div>

                  <div className="grid grid-cols-2 gap-[12px]">
                    <div className="p-[16px] rounded-lg bg-surface-container">
                      <div className="text-[12px] font-medium text-on-surface-variant uppercase tracking-tight">
                        Base Areas
                      </div>
                      <div className="text-[20px] leading-[28px] font-semibold text-on-surface">
                        {fmt(results.baseArea)}
                      </div>
                    </div>
                    <div className="p-[16px] rounded-lg bg-surface-container">
                      <div className="text-[12px] font-medium text-on-surface-variant uppercase tracking-tight">
                        Lateral Area
                      </div>
                      <div className="text-[20px] leading-[28px] font-semibold text-on-surface">
                        {fmt(results.lateralArea)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Donut Chart */}
                <div className="relative w-48 h-48 flex items-center justify-center shrink-0">
                  <svg
                    className="w-full h-full -rotate-90"
                    viewBox="0 0 36 36"
                  >
                    {/* Background ring */}
                    <path
                      className="text-surface-container"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeDasharray="100, 100"
                    />
                    {/* Lateral area segment (renders first, underneath base) */}
                    <path
                      className="text-primary transition-all duration-700 ease-out"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={`${results.lateralPct}, 100`}
                      strokeDashoffset={`-${results.basePct}`}
                    />
                    {/* Base area segment (renders second, on top) */}
                    <path
                      className="text-secondary-container"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={`${results.basePct}, 100`}
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-[12px] font-medium text-on-surface-variant">
                      Ratio
                    </span>
                    <span className="text-[20px] leading-[28px] font-bold text-primary">
                      {results.ratio}
                    </span>
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="mt-[24px] flex gap-[24px]">
                <div className="flex items-center gap-[8px]">
                  <span className="w-3 h-3 rounded-full bg-secondary-container" />
                  <span className="text-[12px] font-medium text-on-surface-variant">
                    Base Area Contribution
                  </span>
                </div>
                <div className="flex items-center gap-[8px]">
                  <span className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-[12px] font-medium text-on-surface-variant">
                    Lateral Area Contribution
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 3D Cylinder Visual */}
          <div className="rounded-xl overflow-hidden aspect-[16/9] shadow-sm relative group">
            <img
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXDnol2jL_FrGgsQug7K588PNpLY-3QAViklJuxPS-afT4nhzwY5X4AguHXsAvMS-jkgkT4nELaX37fRHdzQD-N4NSOV3hYbd5lGebQ6Ltj1bluf3Yu1rF01w3ureLLbUrEeaXHmXod5GoGN4qnYNOw1q0SNg8Zd7f_BZc7P-LBs3n4Ie7nmFW7pD1XFCW6v92SxV4_yyATuPBxggfZnl2q1PJ19f5y_PXpu_vFUxGcMXj0aFtZrS0ue_ZCpPl8u0F1UXuKe-y1-mk"
              alt="3D rendering of a translucent blue glass cylinder on a reflective surface"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent flex items-end p-[24px]">
              <div className="text-on-primary">
                <p className="text-[20px] leading-[28px] font-semibold">
                  Precision Engineering
                </p>
                <p className="text-[14px] font-medium opacity-80">
                  Visualizing structural volume in real-time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
