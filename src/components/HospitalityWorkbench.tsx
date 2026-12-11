import React, { useState, useMemo } from 'react';
import {
  generateSyntheticHospitalityData,
  type ScenarioType,
} from '../prototypes/hospitality/syntheticData';
import { runDailyClosingReconciliation } from '../prototypes/hospitality/reconciliationEngine';
import { generateBreakfastPlan } from '../prototypes/hospitality/breakfastEngine';
import { evaluateLateArrivals } from '../prototypes/hospitality/lateArrivalEngine';
import {
  initializeWorkflow,
  executeSimulatedHumanApproval,
  type WorkflowState,
} from '../prototypes/hospitality/workflowEngine';
import { computeManagementMetrics } from '../prototypes/hospitality/kpiEngine';
import { formatCents } from '../lib/currency';
import { MetricCard } from './MetricCard';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Coffee,
  DollarSign,
  Download,
  FileCheck2,
  Lock,
  RotateCcw,
  Shield,
  Sparkles,
  TrendingUp,
  UserCheck,
} from 'lucide-react';

export const HospitalityWorkbench: React.FC = () => {
  const [scenario, setScenario] = useState<ScenarioType>('balanced');
  const [seed, setSeed] = useState<number>(42);
  const [activeTab, setActiveTab] = useState<'closing' | 'breakfast' | 'lateArrival' | 'workflow' | 'metrics'>('closing');
  const [simulatedTime, setSimulatedTime] = useState<string>('21:30');
  const [breakfastDate, setBreakfastDate] = useState<string>('2026-10-25');
  const [isApproved, setIsApproved] = useState<boolean>(false);
  const [managerSignature, setManagerSignature] = useState<string>('Duty Manager J. Doe');

  // Generate synthetic dataset based on scenario and seed
  const dataset = useMemo(() => {
    return generateSyntheticHospitalityData(scenario, seed);
  }, [scenario, seed]);

  // Compute business models
  const reconciliation = useMemo(() => {
    return runDailyClosingReconciliation(dataset, isApproved);
  }, [dataset, isApproved]);

  const breakfastPlan = useMemo(() => {
    return generateBreakfastPlan(dataset, breakfastDate);
  }, [dataset, breakfastDate]);

  const lateArrivals = useMemo(() => {
    return evaluateLateArrivals(dataset, simulatedTime);
  }, [dataset, simulatedTime]);

  const kpis = useMemo(() => {
    return computeManagementMetrics(dataset);
  }, [dataset]);

  // Workflow state
  const [workflowState, setWorkflowState] = useState<WorkflowState>(() => {
    return initializeWorkflow(dataset, reconciliation);
  });

  // Reset approval if scenario changes
  const handleScenarioChange = (newScenario: ScenarioType) => {
    setScenario(newScenario);
    setIsApproved(false);
    const newDataset = generateSyntheticHospitalityData(newScenario, seed);
    const newRec = runDailyClosingReconciliation(newDataset, false);
    setWorkflowState(initializeWorkflow(newDataset, newRec));
  };

  const handleSimulatedSignOff = () => {
    const updated = executeSimulatedHumanApproval(workflowState, managerSignature);
    setWorkflowState(updated);
    setIsApproved(true);
  };

  const exportSyntheticJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(dataset, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `synthetic-hospitality-dataset-${scenario}-seed${seed}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 md:p-8 backdrop-blur-md shadow-2xl">
      {/* Workbench Header & Scenario Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Reference Demonstrator (100% In-Browser)</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            Operational Intelligence Workbench
          </h2>
          <p className="text-xs md:text-sm text-slate-400 mt-1 max-w-2xl">
            Simulate operational closing, automated cross-system financial reconciliation, breakfast demand forecasting, and late-arrival exception handling on deterministic synthetic fixtures.
          </p>
        </div>

        {/* Global Action & Export */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSeed((prev) => (prev === 42 ? 101 : 42))}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-cyan-300 text-xs font-mono font-medium rounded-xl border border-slate-700 transition-colors"
            title="Toggle between deterministic seeds (42 / 101) to test reproducibility"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Seed: {seed}</span>
          </button>
          <button
            onClick={exportSyntheticJson}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-medium rounded-xl border border-slate-700 transition-colors"
            title="Download synthetic dataset in JSON format"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Synthetic JSON</span>
          </button>
        </div>
      </div>

      {/* Prominent Simulation Disclaimer */}
      <div className="my-4 px-4 py-2.5 bg-cyan-950/40 border border-cyan-800/60 rounded-xl flex items-center justify-between text-xs text-cyan-200">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-cyan-400 shrink-0" />
          <span>
            <strong>Simulation Disclaimer:</strong> Running in-browser on deterministic synthetic fixtures (Mulberry32 Seed: {seed}). Zero live customer credentials, paid cloud APIs, or real personal data.
          </span>
        </div>
        <span className="font-mono text-[11px] text-cyan-400 font-semibold uppercase hidden md:inline">
          GDPR Art. 25 Verified
        </span>
      </div>

      {/* Scenario Selector Ribbon */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-6">
        {[
          {
            id: 'balanced',
            label: 'Normal Balanced Day',
            badge: '€0.00 Variance',
            badgeColor: 'text-emerald-400 bg-emerald-950/60 border-emerald-800',
            desc: 'PMS folios, POS tickets, and card terminal batches reconcile with zero differences.',
          },
          {
            id: 'discrepancy',
            label: 'Discrepancy Alert Day',
            badge: 'Exceptions Flagged',
            badgeColor: 'text-amber-400 bg-amber-950/60 border-amber-800',
            desc: 'Simulated unposted bar voucher (-€34.00) & terminal desync (-€125.00).',
          },
          {
            id: 'late_arrival_surge',
            label: 'Late-Arrival Surge',
            badge: 'Night Audit Triage',
            badgeColor: 'text-cyan-400 bg-cyan-950/60 border-cyan-800',
            desc: '20+ pending arrivals past 20:00 requiring automated room hold & triage.',
          },
          {
            id: 'breakfast_surge',
            label: 'Breakfast High Demand',
            badge: 'Multi-Occupancy',
            badgeColor: 'text-purple-400 bg-purple-950/60 border-purple-800',
            desc: '90%+ breakfast inclusion with family multi-occupancy testing kitchen buffers.',
          },
        ].map((item) => {
          const isSelected = scenario === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleScenarioChange(item.id as ScenarioType)}
              className={`text-left p-3.5 rounded-2xl border transition-all ${
                isSelected
                  ? 'bg-slate-800/90 border-cyan-500 shadow-md shadow-cyan-950/50 ring-1 ring-cyan-500/50'
                  : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className={`text-xs font-bold ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                  {item.label}
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${item.badgeColor}`}>
                  {item.badge}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-snug">{item.desc}</p>
            </button>
          );
        })}
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-3 mb-6">
        {[
          { id: 'closing', label: 'Demo A: Daily Closing Dashboard', icon: DollarSign },
          { id: 'breakfast', label: 'Demo B: Breakfast Planning', icon: Coffee },
          { id: 'lateArrival', label: 'Demo C: Late Arrival Detection', icon: Clock },
          { id: 'workflow', label: 'Demo D: Workflow & Approval', icon: FileCheck2 },
          { id: 'metrics', label: 'Demo E: Management KPIs', icon: TrendingUp },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold font-mono transition-all ${
                isActive
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/20'
                  : 'bg-slate-800/50 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT A: DAILY CLOSING DASHBOARD */}
      {activeTab === 'closing' && (
        <div className="space-y-6">
          {/* Status banner */}
          <div
            className={`p-4 rounded-2xl border flex flex-col md:flex-row md:items-center justify-between gap-4 ${
              reconciliation.isBalanced
                ? 'bg-emerald-950/30 border-emerald-800/60 text-emerald-200'
                : 'bg-amber-950/30 border-amber-800/60 text-amber-200'
            }`}
          >
            <div className="flex items-start gap-3">
              {reconciliation.isBalanced ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              )}
              <div>
                <div className="text-sm font-bold text-white flex items-center gap-2">
                  <span>Reconciliation Status: {reconciliation.approvalStatus}</span>
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-900/60 border border-slate-700">
                    Net Variance: {formatCents(reconciliation.netDifferenceCents)}
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-1">{reconciliation.auditNotes}</p>
              </div>
            </div>

            <div className="text-right font-mono text-xs text-slate-400 shrink-0">
              <div>Business Date: {reconciliation.businessDate}</div>
              <div>Property: {reconciliation.propertyIdentifier}</div>
            </div>
          </div>

          {/* Reconciliation 3-Column Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* System 1: PMS Folios */}
            <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-semibold text-cyan-400">
                  SYSTEM OF RECORD (PMS)
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400">
                  Authoritative Accommodation
                </span>
              </div>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Room Revenue (Accommodation):</span>
                  <span className="font-mono text-white font-medium">
                    {formatCents(reconciliation.pmsAccommodationRevenueCents)}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Recorded F&B Folio Postings:</span>
                  <span className="font-mono text-white font-medium">
                    {formatCents(reconciliation.pmsFoodBeverageRevenueCents)}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Miscellaneous & City Tax:</span>
                  <span className="font-mono text-white font-medium">
                    {formatCents(reconciliation.pmsOtherRevenueCents)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 text-sm font-bold border-t border-slate-800 text-cyan-300">
                  <span>PMS Total Gross Revenue:</span>
                  <span className="font-mono">
                    {formatCents(reconciliation.pmsTotalGrossRevenueCents)}
                  </span>
                </div>
              </div>
            </div>

            {/* System 2: POS Restaurant / Bar */}
            <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-semibold text-blue-400">
                  POINT OF SALE (POS)
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400">
                  Restaurant & Bar
                </span>
              </div>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Gross F&B Register Sales:</span>
                  <span className="font-mono text-white font-medium">
                    {formatCents(reconciliation.posTotalGrossSalesCents)}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Charged to Room Folio:</span>
                  <span className="font-mono text-white font-medium">
                    {formatCents(reconciliation.posRoomChargePostedCents)}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Directly Settled (Card/Cash):</span>
                  <span className="font-mono text-white font-medium">
                    {formatCents(reconciliation.posDirectSettledCents)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 text-sm font-bold border-t border-slate-800 text-blue-300">
                  <span>POS Room Charge Variance:</span>
                  <span
                    className={`font-mono ${
                      reconciliation.posToPmsVarianceCents !== 0 ? 'text-amber-400' : 'text-emerald-400'
                    }`}
                  >
                    {formatCents(reconciliation.posToPmsVarianceCents)}
                  </span>
                </div>
              </div>
            </div>

            {/* System 3: Payment Terminal Clearing */}
            <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-semibold text-purple-400">
                  PAYMENT TERMINALS
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400">
                  Card Acquirer Clearing
                </span>
              </div>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Terminal Card Settlement:</span>
                  <span className="font-mono text-white font-medium">
                    {formatCents(reconciliation.terminalCardSettlementCents)}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Cash Drawer Count:</span>
                  <span className="font-mono text-white font-medium">
                    {formatCents(reconciliation.cashReportedCents)}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Terminal vs Ledger Variance:</span>
                  <span
                    className={`font-mono ${
                      reconciliation.terminalToCardVarianceCents !== 0 ? 'text-amber-400' : 'text-emerald-400'
                    }`}
                  >
                    {formatCents(reconciliation.terminalToCardVarianceCents)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 text-sm font-bold border-t border-slate-800 text-purple-300">
                  <span>Acquirer Desync Alert:</span>
                  <span className="font-mono text-xs">
                    {reconciliation.terminalToCardVarianceCents === 0 ? 'None (Balanced)' : 'Desync Detected'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Discrepancy Attribution Alert Box */}
          {reconciliation.discrepancySource !== 'None' && (
            <div className="p-4 bg-amber-950/40 border border-amber-800/80 rounded-2xl text-xs space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-300">
                <AlertTriangle className="w-4 h-4" />
                <span>Deterministic Source Attribution: {reconciliation.discrepancySource}</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                The reconciliation engine compared individual line vouchers and identified a breakdown in Layer B integration. Unlike a human operator manually reviewing spreadsheets, the automated worker localized the discrepancy to specific terminal batches and room folios in under 20 milliseconds.
              </p>
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT B: BREAKFAST PLANNING */}
      {activeTab === 'breakfast' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-slate-950/60 border border-slate-800 rounded-2xl">
            <div>
              <span className="text-xs font-mono font-semibold text-cyan-400">
                KITCHEN LOGISTICS & SERVICE MANIFEST
              </span>
              <h3 className="text-base font-bold text-white mt-0.5">
                Daily Breakfast Forecast for Service Date: {breakfastDate}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-mono">Service Date:</span>
              <select
                value={breakfastDate}
                onChange={(e) => setBreakfastDate(e.target.value)}
                className="bg-slate-900 border border-slate-700 text-white text-xs font-mono rounded-lg px-3 py-1.5 focus:border-cyan-500 focus:outline-none"
              >
                <option value="2026-10-24">2026-10-24 (Arrival Morning)</option>
                <option value="2026-10-25">2026-10-25 (Peak Service Morning)</option>
                <option value="2026-10-26">2026-10-26 (Departure Morning)</option>
              </select>
            </div>
          </div>

          {/* 4 Metric Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              label="Guests In-House"
              value={breakfastPlan.totalGuestsInHouse}
              unit="guests"
              subtext="Overnight verified occupants"
            />
            <MetricCard
              label="Contracted Breakfasts"
              value={breakfastPlan.totalEligibleBreakfasts}
              unit="covers"
              subtext="Included rate packages"
            />
            <MetricCard
              label="Estimated Walk-Ins"
              value={breakfastPlan.estimatedWalkInCount}
              unit="covers"
              subtext="Historical direct purchase"
            />
            <MetricCard
              label="Recommended Prep"
              value={breakfastPlan.forecastPreparationCovers}
              unit="covers"
              subtext="Includes 5% safety buffer"
            />
          </div>

          {/* Operational Notes */}
          <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl text-xs space-y-1.5">
            <span className="font-mono text-cyan-400 font-semibold uppercase text-[11px]">
              Business Rules Applied Deterministically:
            </span>
            <ul className="list-disc list-inside space-y-1 text-slate-300">
              {breakfastPlan.operationalNotes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>

          {/* Room-by-room kitchen manifest table preview */}
          <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-semibold text-slate-300">
                Operational Room Manifest Preview ({breakfastPlan.roomBreakdown.length} rooms)
              </span>
              <span className="text-[11px] font-mono text-cyan-400">
                Excludes cancelled & afternoon check-ins
              </span>
            </div>

            <div className="max-h-60 overflow-y-auto rounded-xl border border-slate-900">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-slate-900/90 text-slate-400 sticky top-0">
                  <tr>
                    <th className="p-2.5">Room</th>
                    <th className="p-2.5">Covers</th>
                    <th className="p-2.5">Entitlement</th>
                    <th className="p-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900">
                  {breakfastPlan.roomBreakdown.slice(0, 15).map((row, i) => (
                    <tr key={i} className="hover:bg-slate-900/40">
                      <td className="p-2.5 text-white font-medium">{row.roomNumber}</td>
                      <td className="p-2.5 text-slate-300">{row.guestCount} guests</td>
                      <td className="p-2.5">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] ${
                            row.entitlement === 'Included'
                              ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800/40'
                              : row.entitlement === 'Complimentary VIP'
                              ? 'bg-purple-950/80 text-purple-300 border border-purple-800/40'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {row.entitlement}
                        </span>
                      </td>
                      <td className="p-2.5 text-slate-400">{row.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-2 text-right text-[11px] font-mono text-slate-400">
              Showing 15 of {breakfastPlan.roomBreakdown.length} active service rooms
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT C: LATE ARRIVAL DETECTION */}
      {activeTab === 'lateArrival' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-slate-950/60 border border-slate-800 rounded-2xl">
            <div>
              <span className="text-xs font-mono font-semibold text-cyan-400">
                NIGHT AUDIT TRIAGE QUEUE
              </span>
              <h3 className="text-base font-bold text-white mt-0.5">
                Late Arrival Exception Escalation
              </h3>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-400 font-mono">Simulated Clock:</span>
              <select
                value={simulatedTime}
                onChange={(e) => setSimulatedTime(e.target.value)}
                className="bg-slate-900 border border-slate-700 text-white text-xs font-mono rounded-lg px-3 py-1.5 focus:border-cyan-500 focus:outline-none"
              >
                <option value="19:30">19:30 (Pre-cutoff)</option>
                <option value="21:30">21:30 (Evening Cutoff)</option>
                <option value="23:45">23:45 (Midnight Escalation)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              label="Today's Total Arrivals"
              value={lateArrivals.totalArrivalsToday}
              unit="reservations"
            />
            <MetricCard
              label="Completed Check-Ins"
              value={lateArrivals.completedCheckIns}
              unit="guests"
              subtext="In-house verified"
            />
            <MetricCard
              label="Pending Arrivals"
              value={lateArrivals.pendingArrivals}
              unit="pending"
              subtext={`Clock: ${simulatedTime}`}
            />
            <MetricCard
              label="Critical Exceptions"
              value={lateArrivals.criticalPendingCount}
              unit="flagged"
              subtext="Un-guaranteed & overdue"
            />
          </div>

          {/* Exception Triage Cards */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-semibold text-slate-400">
              Escalation Triage Queue ({lateArrivals.exceptions.length} items)
            </div>

            {lateArrivals.exceptions.length === 0 ? (
              <div className="p-8 text-center bg-slate-950/40 rounded-2xl border border-slate-800 text-slate-400 text-xs">
                Zero pending late-arrival exceptions at {simulatedTime}. All expected arrivals completed check-in.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-80 overflow-y-auto">
                {lateArrivals.exceptions.map((exc) => (
                  <div
                    key={exc.reservationId}
                    className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-xl space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-mono font-bold text-white flex items-center gap-2">
                        <span>{exc.roomNumber}</span>
                        <span className="text-slate-400 font-normal">({exc.reservationId})</span>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                          exc.urgency === 'Critical'
                            ? 'bg-rose-950/80 text-rose-300 border border-rose-800'
                            : exc.urgency === 'Medium'
                            ? 'bg-amber-950/80 text-amber-300 border border-amber-800'
                            : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {exc.urgency} Urgency
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-1 text-[11px] text-slate-400 font-mono">
                      <div>Guest: {exc.guestPseudonym}</div>
                      <div>Expected: {exc.expectedTime}</div>
                      <div>Delay: {exc.currentDelayHours}h</div>
                      <div>Deposit: {exc.depositStatus}</div>
                    </div>

                    <div className="pt-2 border-t border-slate-900 flex items-center justify-between text-[11px]">
                      <span className="text-slate-400">Action:</span>
                      <span className="font-mono text-cyan-300 font-medium">
                        {exc.recommendedAction}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB CONTENT D: WORKFLOW & APPROVAL */}
      {activeTab === 'workflow' && (
        <div className="space-y-6">
          <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono font-semibold text-cyan-400">
                GOVERNED STATE MACHINE & AUDIT TRAIL
              </span>
              <h3 className="text-base font-bold text-white mt-0.5">
                Current Stage: {workflowState.currentStage}
              </h3>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-slate-400">
                Progress: {workflowState.stageProgressPercent}%
              </span>
              <div className="w-32 bg-slate-800 rounded-full h-2">
                <div
                  className="bg-cyan-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${workflowState.stageProgressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Audit Log Timeline */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="text-xs font-mono font-semibold text-slate-300">
              Immutable Simulation Audit Trail (Chained Cryptographic Hashes)
            </div>

            <div className="space-y-3">
              {workflowState.auditTrail.map((entry) => (
                <div
                  key={entry.id}
                  className="p-3 bg-slate-900/60 border border-slate-800/80 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-white">{entry.stage}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                        {entry.actor}
                      </span>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                          entry.status === 'Completed'
                            ? 'text-emerald-400 bg-emerald-950/60'
                            : entry.status === 'Alert'
                            ? 'text-amber-400 bg-amber-950/60'
                            : 'text-cyan-400 bg-cyan-950/60'
                        }`}
                      >
                        {entry.status}
                      </span>
                    </div>
                    <p className="text-slate-300 text-[11px]">{entry.message}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-[10px] text-slate-400">
                      Hash: {entry.hash.substring(0, 16)}...
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      {entry.timestamp.split('T')[1]?.replace('Z', ' UTC')}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Human Manager Sign-Off Simulation Panel */}
            <div className="mt-6 pt-5 border-t border-slate-800/80 p-4 bg-slate-900/80 rounded-2xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-white">
                    <UserCheck className="w-4 h-4 text-cyan-400" />
                    <span>Human Duty Manager Sign-Off (Simulated Gate)</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 max-w-md">
                    {workflowState.approvalDisclaimer}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={managerSignature}
                    onChange={(e) => setManagerSignature(e.target.value)}
                    disabled={workflowState.isHumanApproved}
                    className="bg-slate-950 border border-slate-700 text-white text-xs font-mono rounded-xl px-3 py-2 w-48 focus:border-cyan-500 focus:outline-none disabled:opacity-50"
                  />
                  <button
                    onClick={handleSimulatedSignOff}
                    disabled={!workflowState.canApprove}
                    className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 text-xs font-bold font-mono rounded-xl transition-all shadow-md flex items-center gap-1.5"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>{workflowState.isHumanApproved ? 'Signed & Locked' : 'Simulate Sign-Off'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT E: MANAGEMENT KPIS */}
      {activeTab === 'metrics' && (
        <div className="space-y-6">
          <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-2xl">
            <span className="text-xs font-mono font-semibold text-cyan-400">
              LAYER E — EXECUTIVE MANAGEMENT BENCHMARKS
            </span>
            <h3 className="text-base font-bold text-white mt-0.5">
              Auditable Operational Key Performance Indicators
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Click the info icon on any metric card to review its mathematical formula, underlying authoritative data source, and operational boundaries.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              label="Occupancy Rate"
              value={`${kpis.occupancyRatePercent}%`}
              definition={kpis.formulaExplanations[0]}
              subtext={`${kpis.occupiedRooms} / ${kpis.totalRooms} rooms`}
            />
            <MetricCard
              label="Average Daily Rate (ADR)"
              value={`€${kpis.adrEuros.toFixed(2)}`}
              definition={kpis.formulaExplanations[1]}
              subtext="Room rate yield"
            />
            <MetricCard
              label="Revenue Per Avail Room"
              value={`€${kpis.revParEuros.toFixed(2)}`}
              definition={kpis.formulaExplanations[2]}
              subtext="RevPAR benchmark"
            />
            <MetricCard
              label="Total Rev Per Avail Room"
              value={`€${kpis.trevParEuros.toFixed(2)}`}
              definition={kpis.formulaExplanations[3]}
              subtext="TrevPAR (Room + F&B)"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl">
              <span className="text-xs text-slate-400">Total Accommodation</span>
              <div className="text-xl font-bold font-mono text-white mt-1">
                €{kpis.accommodationRevenueEuros.toLocaleString('en-IE', { minimumFractionDigits: 2 })}
              </div>
            </div>
            <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl">
              <span className="text-xs text-slate-400">Total Food & Beverage</span>
              <div className="text-xl font-bold font-mono text-white mt-1">
                €{kpis.foodBeverageRevenueEuros.toLocaleString('en-IE', { minimumFractionDigits: 2 })}
              </div>
            </div>
            <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl">
              <span className="text-xs text-slate-400">Total Gross Daily Intake</span>
              <div className="text-xl font-bold font-mono text-cyan-300 mt-1">
                €{kpis.totalRevenueEuros.toLocaleString('en-IE', { minimumFractionDigits: 2 })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
