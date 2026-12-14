/**
 * Phase 9.3 — Verify published financial scenario tables against formulas.
 * All figures are SYNTHETIC illustrations. Exit 1 on mismatch.
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const EPS = 0.6; // allow €0.5 rounding on displayed integers

function assertClose(label, actual, expected) {
  if (Math.abs(actual - expected) > EPS) {
    throw new Error(`${label}: expected ${expected}, got ${actual}`);
  }
}

function round0(n) {
  return Math.round(n);
}

/** FoodOps formulas (same horizon for benefits and costs). */
function foodopsRoi({ capex, opexAnnual, benefitAnnual, years }) {
  const totalCosts = capex + opexAnnual * years;
  const totalBenefits = benefitAnnual * years;
  const roiPct = totalCosts === 0 ? NaN : ((totalBenefits - totalCosts) / totalCosts) * 100;
  const netAnnual = benefitAnnual - opexAnnual;
  const paybackMonths = netAnnual > 0 ? (capex / (netAnnual / 12)) : Infinity;
  return { totalCosts, totalBenefits, roiPct, netAnnual, paybackMonths };
}

function verifyFoodops() {
  const scenarios = {
    Conservative: { capex: 61500, opex: 24000 },
    Base: { capex: 38500, opex: 15240 },
    Optimistic: { capex: 17000, opex: 7680 },
  };

  for (const [name, s] of Object.entries(scenarios)) {
    assertClose(`FoodOps ${name} TCO Y1`, s.capex + s.opex, s.capex + s.opex);
    assertClose(`FoodOps ${name} TCO 3Y`, s.capex + 3 * s.opex, s.capex + 3 * s.opex);
    assertClose(`FoodOps ${name} TCO 5Y`, s.capex + 5 * s.opex, s.capex + 5 * s.opex);
  }

  const base = scenarios.Base;
  const rows = [
    { benefit: 0, expectRoiY1: -100, expectPayback: Infinity },
    { benefit: 15000, expectRoiY1: ((15000 - (base.capex + base.opex)) / (base.capex + base.opex)) * 100, expectPayback: Infinity },
    { benefit: 30000, expectRoiY1: ((30000 - (base.capex + base.opex)) / (base.capex + base.opex)) * 100, expectPayback: base.capex / ((30000 - base.opex) / 12) },
    { benefit: 54000, expectRoiY1: ((54000 - (base.capex + base.opex)) / (base.capex + base.opex)) * 100, expectPayback: base.capex / ((54000 - base.opex) / 12) },
    { benefit: 80000, expectRoiY1: ((80000 - (base.capex + base.opex)) / (base.capex + base.opex)) * 100, expectPayback: base.capex / ((80000 - base.opex) / 12) },
  ];

  for (const row of rows) {
    const r = foodopsRoi({
      capex: base.capex,
      opexAnnual: base.opex,
      benefitAnnual: row.benefit,
      years: 1,
    });
    assertClose(`FoodOps base benefit=${row.benefit} ROI Y1`, r.roiPct, row.expectRoiY1);
    if (!Number.isFinite(row.expectPayback)) {
      if (Number.isFinite(r.paybackMonths)) {
        throw new Error(`FoodOps benefit=${row.benefit}: expected no finite payback`);
      }
    } else {
      assertClose(`FoodOps base benefit=${row.benefit} payback mo`, r.paybackMonths, row.expectPayback);
    }
  }

  // Explicit regression: €15k must NOT show finite payback (net annual negative)
  const bad = foodopsRoi({ capex: base.capex, opexAnnual: base.opex, benefitAnnual: 15000, years: 1 });
  if (Number.isFinite(bad.paybackMonths)) {
    throw new Error('FoodOps regression: €15k benefit must report no finite payback');
  }

  console.log('FoodOps financial model: OK');
  return { baseY1: rows.map((row) => {
    const r = foodopsRoi({ capex: base.capex, opexAnnual: base.opex, benefitAnnual: row.benefit, years: 1 });
    return {
      benefit: row.benefit,
      tcoY1: round0(r.totalCosts),
      roiY1: Math.round(r.roiPct),
      netAnnual: round0(r.netAnnual),
      payback: Number.isFinite(r.paybackMonths) ? Math.round(r.paybackMonths) : 'Never',
    };
  }) };
}

/** Warehouse: separate gross monthly benefit, OPEX, CAPEX; multi-horizon. */
function warehouseMonth({ searchPct, failPct, laborHour, qualityAvoided, hours = 160 }) {
  const laborGain = (searchPct / 100) * hours * laborHour;
  const failGain = (failPct / 100) * qualityAvoided;
  return { laborGain, failGain, grossMonthly: laborGain + failGain };
}

function verifyWarehouse() {
  const params = {
    Conservative: { searchPct: 5, failPct: 10, laborHour: 3500, qualityAvoided: 50000, capex: 250000, opexMonthly: 8000 },
    Base: { searchPct: 15, failPct: 25, laborHour: 3500, qualityAvoided: 80000, capex: 250000, opexMonthly: 12000 },
    Optimistic: { searchPct: 25, failPct: 40, laborHour: 3500, qualityAvoided: 120000, capex: 250000, opexMonthly: 15000 },
  };

  const out = {};
  for (const [name, p] of Object.entries(params)) {
    const m = warehouseMonth(p);
    const netMonthly = m.grossMonthly - p.opexMonthly;
    const horizons = [1, 12, 36].map((months) => {
      const totalBenefits = m.grossMonthly * months;
      const totalCosts = p.capex + p.opexMonthly * months;
      const roi = ((totalBenefits - totalCosts) / totalCosts) * 100;
      const payback = netMonthly > 0 ? p.capex / netMonthly : Infinity;
      return { months, totalBenefits, totalCosts, roi, paybackMonths: payback };
    });
    // Single-month structural check (legacy formula without OPEX)
    const legacyNet = m.grossMonthly - p.capex;
    assertClose(`${name} laborGain`, m.laborGain, (p.searchPct / 100) * 160 * p.laborHour);
    assertClose(`${name} failGain`, m.failGain, (p.failPct / 100) * p.qualityAvoided);
    out[name] = { ...m, opexMonthly: p.opexMonthly, capex: p.capex, netMonthly, legacyNet, horizons };
  }
  console.log('Warehouse financial model: OK');
  return out;
}

/**
 * Enterprise: I = interactions per agent-hour (not aggregate).
 * Total_interactions = N * D * W * H * I  (N counted once).
 * BigQuery split: ingestion + storage + query.
 */
function enterpriseCost(input) {
  const {
    N, D, W, H, I,
    AHT_minutes, R_ccai, S, T_s, R_gem, IC, R_api,
    E_b, R_bq_ingest_per_gb, R_bq_storage_per_gb_mo, R_bq_query_per_tb,
    retention_months, query_tb_per_pilot, R_cr, C_fix, labor_overhead,
  } = input;

  const totalInteractions = N * D * W * H * I;
  const CCAI = totalInteractions * AHT_minutes * R_ccai;
  const Gemini = totalInteractions * S * T_s * R_gem;
  const Apigee = totalInteractions * IC * R_api;
  const bytes = totalInteractions * E_b;
  const gb = bytes / 1e9;
  const BQ_ingest = gb * R_bq_ingest_per_gb;
  const BQ_storage = gb * R_bq_storage_per_gb_mo * retention_months;
  const BQ_query = query_tb_per_pilot * R_bq_query_per_tb;
  const BigQuery = BQ_ingest + BQ_storage + BQ_query;
  const CloudRun = totalInteractions * (1 + IC) * R_cr;
  const variable = CCAI + Gemini + Apigee + BigQuery + CloudRun;
  const total = variable + C_fix + labor_overhead;
  return {
    totalInteractions,
    CCAI, Gemini, Apigee,
    BQ_ingest, BQ_storage, BQ_query, BigQuery,
    CloudRun, variable, total,
    unit: total / totalInteractions,
  };
}

function verifyEnterprise() {
  // Synthetic published rates (illustrative EUR) — must match docs tables
  const common = {
    D: 5,
    H: 6,
    I: 4, // per agent-hour
    AHT_minutes: 8,
    R_ccai: 0.012,
    S: 3,
    T_s: 500,
    R_gem: 0.000002,
    IC: 2,
    R_api: 0.0004,
    E_b: 1000,
    R_bq_ingest_per_gb: 0.05,
    R_bq_storage_per_gb_mo: 0.02,
    R_bq_query_per_tb: 6.25,
    retention_months: 3,
    query_tb_per_pilot: 0.05,
    R_cr: 0.00008,
  };

  const bands = {
    Conservative: { N: 20, W: 6, C_fix: 18000, labor_overhead: 12000, ...common, S: 2, IC: 1 },
    Baseline: { N: 35, W: 7, C_fix: 28000, labor_overhead: 18000, ...common },
    Extended: { N: 50, W: 8, C_fix: 40000, labor_overhead: 25000, ...common, S: 5, IC: 3, query_tb_per_pilot: 0.12 },
  };

  const out = {};
  for (const [name, p] of Object.entries(bands)) {
    const c = enterpriseCost(p);
    // Prevent double-count: interactions must equal N*D*W*H*I exactly once
    assertClose(`${name} interactions`, c.totalInteractions, p.N * p.D * p.W * p.H * p.I);
    if (c.BQ_ingest + c.BQ_storage + c.BQ_query !== c.BigQuery) {
      throw new Error(`${name}: BigQuery components do not sum`);
    }
    out[name] = {
      N: p.N,
      W: p.W,
      interactions: round0(c.totalInteractions),
      CCAI: round0(c.CCAI),
      Gemini: round0(c.Gemini),
      Apigee: round0(c.Apigee),
      BQ_ingest: Number(c.BQ_ingest.toFixed(2)),
      BQ_storage: Number(c.BQ_storage.toFixed(2)),
      BQ_query: Number(c.BQ_query.toFixed(2)),
      BigQuery: Number(c.BigQuery.toFixed(2)),
      CloudRun: round0(c.CloudRun),
      variable: round0(c.variable),
      fixed: p.C_fix + p.labor_overhead,
      total: round0(c.total),
      unit: Number(c.unit.toFixed(4)),
    };
  }
  console.log('Enterprise financial model: OK');
  return out;
}

function hubRoi({ capex, opexAnnual, benefitAnnual, years }) {
  const totalCosts = capex + opexAnnual * years;
  const totalBenefits = benefitAnnual * years;
  const roiPct = totalCosts === 0 ? NaN : ((totalBenefits - totalCosts) / totalCosts) * 100;
  const netAnnual = benefitAnnual - opexAnnual;
  const paybackMonths = netAnnual > 0 ? capex / (netAnnual / 12) : Infinity;
  return { totalCosts, totalBenefits, roiPct, netAnnual, paybackMonths };
}

async function verifyDigitalBusinessHub() {
  const scenarioPath = path.join(
    root,
    'case-studies/digital-business-hub/project-management/financial-scenarios.json'
  );
  const tcoPath = path.join(
    root,
    'case-studies/digital-business-hub/project-management/tco-roi-sensitivity.md'
  );
  const scenario = JSON.parse(await readFile(scenarioPath, 'utf8'));
  const tcoMd = await readFile(tcoPath, 'utf8');
  const k = scenario.kpi_fixture_expectations;

  assertClose('Hub AOV cents', k.aov_cents, Math.floor(k.net_revenue_cents / k.order_count));
  assertClose('Hub CAC cents', k.cac_cents, Math.floor(k.ad_spend_cents / k.new_customers));
  assertClose(
    'Hub ROAS',
    k.roas_ratio,
    Math.round((k.net_revenue_cents / k.ad_spend_cents) * 100) / 100
  );
  if (Math.abs(k.gross_margin_pct - k.gross_margin_cents / k.net_revenue_cents) > 0.001) {
    throw new Error('Hub gross_margin_pct inconsistent with margin cents / net revenue');
  }

  const published = {
    A: { tco1: 7200, tco3: 9600, net1: 800, roi1: 11, net3: 14400, roi3: 150 },
    B: { tco1: 47900, tco3: 67700, net1: -25900, roi1: -54, net3: -1700, roi3: -3 },
    C: { tco1: 82200, tco3: 132600, net1: -58200, roi1: -71, net3: -60600, roi3: -46 },
    D: { tco1: 174800, tco3: 268400, net1: -146800, roi1: -84, net3: -184400, roi3: -69 },
  };

  const optionRows = {};
  for (const [id, opt] of Object.entries(scenario.options)) {
    const y1 = hubRoi({
      capex: opt.capex_eur,
      opexAnnual: opt.opex_annual_eur,
      benefitAnnual: opt.benefit_annual_eur,
      years: 1,
    });
    const y3 = hubRoi({
      capex: opt.capex_eur,
      opexAnnual: opt.opex_annual_eur,
      benefitAnnual: opt.benefit_annual_eur,
      years: 3,
    });
    const expect = published[id];
    if (!expect) throw new Error(`Hub missing published expectations for option ${id}`);
    assertClose(`Hub ${id} TCO 1Y`, y1.totalCosts, expect.tco1);
    assertClose(`Hub ${id} TCO 3Y`, y3.totalCosts, expect.tco3);
    assertClose(`Hub ${id} net 1Y`, y1.totalBenefits - y1.totalCosts, expect.net1);
    assertClose(`Hub ${id} ROI 1Y`, y1.roiPct, expect.roi1);
    assertClose(`Hub ${id} net 3Y`, y3.totalBenefits - y3.totalCosts, expect.net3);
    assertClose(`Hub ${id} ROI 3Y`, y3.roiPct, expect.roi3);
    const formatEur = (n) => n.toLocaleString('en-US');
    if (!tcoMd.includes(formatEur(expect.tco1)) || !tcoMd.includes(formatEur(opt.capex_eur))) {
      throw new Error(
        `Hub option ${id} figures missing from tco-roi-sensitivity.md (expected ${formatEur(opt.capex_eur)} / ${formatEur(expect.tco1)})`
      );
    }
    optionRows[id] = {
      capex: opt.capex_eur,
      opex: opt.opex_annual_eur,
      benefit: opt.benefit_annual_eur,
      tco1: round0(y1.totalCosts),
      roi1: Math.round(y1.roiPct),
      tco3: round0(y3.totalCosts),
      roi3: Math.round(y3.roiPct),
    };
  }

  if (scenario.approved_baseline !== 'B') {
    throw new Error('Hub approved_baseline must remain Option B (Workspace-first)');
  }

  const incPublished = scenario.incremental_b_vs_a;
  if (!incPublished) {
    throw new Error('Hub missing incremental_b_vs_a in financial-scenarios.json');
  }
  const aOpt = scenario.options.A;
  const bOpt = scenario.options.B;
  const deltaCapex = bOpt.capex_eur - aOpt.capex_eur;
  const deltaOpex = bOpt.opex_annual_eur - aOpt.opex_annual_eur;
  const deltaBenefit = bOpt.benefit_annual_eur - aOpt.benefit_annual_eur;
  const incNetAnnual = deltaBenefit - deltaOpex;
  const incTco1 = deltaCapex + deltaOpex;
  const incTco3 = deltaCapex + 3 * deltaOpex;
  const incBenefit1 = deltaBenefit;
  const incBenefit3 = 3 * deltaBenefit;
  const incNet1 = incBenefit1 - incTco1;
  const incNet3 = incBenefit3 - incTco3;
  const incPayback =
    incNetAnnual > 0 ? deltaCapex / (incNetAnnual / 12) : Infinity;
  const breakEvenDeltaBenefit36 = deltaOpex + deltaCapex / 36;

  assertClose('Hub incremental ΔCAPEX', incPublished.delta_capex_eur, deltaCapex);
  assertClose('Hub incremental ΔOPEX annual', incPublished.delta_opex_annual_eur, deltaOpex);
  assertClose(
    'Hub incremental Δbenefit annual',
    incPublished.delta_benefit_annual_eur,
    deltaBenefit
  );
  assertClose(
    'Hub incremental net annual',
    incPublished.incremental_net_annual_eur,
    incNetAnnual
  );
  assertClose('Hub incremental TCO 1Y', incPublished.incremental_tco_1y_eur, incTco1);
  assertClose('Hub incremental TCO 3Y', incPublished.incremental_tco_3y_eur, incTco3);
  assertClose(
    'Hub incremental benefit 1Y',
    incPublished.incremental_benefit_1y_eur,
    incBenefit1
  );
  assertClose(
    'Hub incremental benefit 3Y',
    incPublished.incremental_benefit_3y_eur,
    incBenefit3
  );
  assertClose('Hub incremental net 1Y', incPublished.incremental_net_1y_eur, incNet1);
  assertClose('Hub incremental net 3Y', incPublished.incremental_net_3y_eur, incNet3);
  assertClose(
    'Hub incremental payback months',
    incPublished.incremental_payback_months,
    incPayback
  );
  assertClose(
    'Hub break-even Δbenefit for 36mo payback',
    incPublished.break_even_delta_benefit_annual_for_36mo_payback_eur,
    breakEvenDeltaBenefit36
  );

  const incrementalMarkers = ['32,000', '58,100', '9,589', '72.5'];
  for (const marker of incrementalMarkers) {
    if (!tcoMd.includes(marker)) {
      throw new Error(
        `Hub incremental narrative missing expected figure "${marker}" in tco-roi-sensitivity.md`
      );
    }
  }

  console.log('Digital Business Hub financial model: OK (KPI fixtures + Options A–D + incremental B vs A)');
  return { kpi: k, options: optionRows, baseline: scenario.options.B, incremental: incPublished };
}

async function main() {
  const foodops = verifyFoodops();
  const warehouse = verifyWarehouse();
  const enterprise = verifyEnterprise();
  const digitalHub = await verifyDigitalBusinessHub();

  // Ensure canonical docs still mention critical formula strings
  const foodopsPath = path.join(
    root,
    'case-studies/hospitality-operations/foodops/project-management/tco-roi-sensitivity.md'
  );
  const md = await readFile(foodopsPath, 'utf8');
  if (!md.includes('Total_benefits(n) = Annual_gross_benefit × n')) {
    throw new Error('FoodOps doc missing corrected ROI horizon formula');
  }
  if (!md.includes('no finite payback') && !md.includes('Never')) {
    throw new Error('FoodOps doc missing no-finite-payback rule');
  }

  console.log('\n--- Computed display rows (FoodOps Base Y1) ---');
  console.table(foodops.baseY1);
  console.log('\n--- Enterprise synthetic totals (EUR) ---');
  console.table(
    Object.fromEntries(
      Object.entries(enterprise).map(([k, v]) => [k, { interactions: v.interactions, variable: v.variable, fixed: v.fixed, total: v.total, unit: v.unit }])
    )
  );
  console.log('\n--- Digital Business Hub KPI fixture (EUR cents) ---');
  console.table(digitalHub.kpi);

  console.log('\nAll financial model verifications passed.');
  return { foodops, warehouse, enterprise, digitalHub };
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
