"use client";
import { useState } from "react";
import { calculateLoan } from "../logic/loan-calculator";

export default function LoanCalculator() {
  const [loanAmount, setLoanAmount] = useState(25000);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(5);

  const { monthlyPayment, totalCost, totalInterest, principalPercent: principalPct, interestPercent: interestPct } = calculateLoan(loanAmount, interestRate, loanTerm);

  return (
    <>
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-[24px] mb-[48px]">
        {/* Inputs Panel */}
        <div className="lg:col-span-5 space-y-[16px]">
          <div className="glass-panel p-[24px] rounded-xl shadow-sm">
            <h3 className="text-[22px] leading-[28px] font-semibold mb-[24px] flex items-center gap-[8px]">
              <span className="material-symbols-outlined text-primary">
                payments
              </span>
              Loan Parameters
            </h3>
            <div className="space-y-[24px]">
              <div>
                <label className="block text-[14px] font-semibold text-on-surface-variant mb-[4px]">
                  Loan Amount
                </label>
                <div className="relative">
                  <span className="absolute left-[16px] top-1/2 -translate-y-1/2 text-outline">
                    $
                  </span>
                  <input
                    className="w-full pl-[36px] pr-[16px] py-[16px] bg-surface-container-lowest border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    type="number"
                    min="0"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Math.max(0, Number(e.target.value) || 0))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-[16px]">
                <div>
                  <label className="block text-[14px] font-semibold text-on-surface-variant mb-[4px]">
                    Interest Rate (APR)
                  </label>
                  <div className="relative">
                    <span className="absolute right-[16px] top-1/2 -translate-y-1/2 text-outline">
                      %
                    </span>
                    <input
                      className="w-full pl-[16px] pr-[36px] py-[16px] bg-surface-container-lowest border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      type="number"
                      step="0.1"
                      min="0"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value) || 0))}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[14px] font-semibold text-on-surface-variant mb-[4px]">
                    Loan Term
                  </label>
                  <select
                    className="w-full px-[16px] py-[16px] bg-surface-container-lowest border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all appearance-none"
                    value={loanTerm}
                    onChange={(e) => setLoanTerm(Math.max(0, Number(e.target.value) || 0))}
                  >
                    <option value={30}>30 Years</option>
                    <option value={15}>15 Years</option>
                    <option value={10}>10 Years</option>
                    <option value={7}>7 Years</option>
                    <option value={5}>5 Years</option>
                    <option value={3}>3 Years</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-7">
          <div className="glass-panel rounded-xl overflow-hidden h-full flex flex-col shadow-sm">
            <div className="p-[24px] flex-grow grid grid-cols-1 md:grid-cols-2 gap-[24px]">
              {/* SVG Donut Chart */}
              <div className="flex flex-col items-center justify-center relative min-h-[250px]">
                <div className="relative w-48 h-48">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    {/* Background circle */}
                    <circle cx="18" cy="18" fill="transparent" r="16" stroke="currentColor" className="text-surface-container-high" strokeWidth="4"></circle>
                    {/* Principal Segment */}
                    <circle
                      cx="18"
                      cy="18"
                      fill="transparent"
                      r="16"
                      stroke="currentColor"
                      className="text-primary"
                      strokeDasharray={`${principalPct} 100`}
                      strokeLinecap="round"
                      strokeWidth="4">
                    </circle>
                    {/* Interest Segment */}
                    {interestPct > 0 && (
                      <circle
                        cx="18"
                        cy="18"
                        fill="transparent"
                        r="16"
                        stroke="currentColor"
                        className="text-[#5b94fd] dark:text-primary-fixed-dim"
                        strokeDasharray={`${interestPct} 100`}
                        strokeDashoffset={`-${principalPct}`}
                        strokeLinecap="round"
                        strokeWidth="4">
                      </circle>
                    )}
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="block text-[12px] font-medium text-outline">
                      Total Cost
                    </span>
                    <span className="text-[22px] leading-[28px] font-semibold text-on-surface">
                      ${Math.round(totalCost).toLocaleString()}
                    </span>
                  </div>
                </div>
                <div className="mt-[24px] flex gap-[16px] flex-wrap justify-center">
                  <div className="flex items-center gap-[4px]">
                    <span className="w-3 h-3 rounded-full bg-primary"></span>
                    <span className="text-[12px] font-medium">Principal</span>
                  </div>
                  <div className="flex items-center gap-[4px]">
                    <span className="w-3 h-3 rounded-full bg-[#5b94fd] dark:bg-primary-fixed-dim"></span>
                    <span className="text-[12px] font-medium">Interest</span>
                  </div>
                </div>
              </div>

              {/* Breakdown */}
              <div className="space-y-[16px]">
                <div className="flex flex-col items-center md:items-start text-center md:text-left pt-[24px] md:pt-0">
                  <span className="text-[14px] font-semibold text-primary uppercase tracking-widest mb-[4px]">
                    Estimated Monthly Payment
                  </span>
                  <div className="text-on-surface text-[48px] leading-[56px] font-black mb-[8px]">
                    ${monthlyPayment > 0 ? monthlyPayment.toFixed(2) : "0.00"}
                  </div>
                  <div className="flex items-center gap-[4px] text-on-surface-variant text-[12px] font-medium mb-[24px]">
                    <span className="material-symbols-outlined text-[16px]">
                      info
                    </span>
                    <span>Fixed monthly payment (P&I)</span>
                  </div>
                  <div className="w-full mt-auto pt-[24px] border-t border-outline-variant grid grid-cols-2 gap-[16px]">
                    <div>
                      <span className="block text-[12px] font-medium text-outline mb-[4px] uppercase tracking-tight">
                        Total Interest
                      </span>
                      <span className="text-[22px] leading-[28px] text-on-surface font-bold">
                        ${(totalInterest > 0 ? Math.round(totalInterest) : 0).toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[12px] font-medium text-outline mb-[4px] uppercase tracking-tight">
                        Total Principal
                      </span>
                      <span className="text-[22px] leading-[28px] text-on-surface font-bold">
                        ${(loanAmount > 0 ? Math.round(loanAmount) : 0).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
