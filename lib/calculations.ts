import { clamp } from "@/lib/utils";
import type { InvestmentMetrics, InvestmentObject, ScoreWeights } from "@/lib/types";

export const defaultWeights: ScoreWeights = {
  yield: 30,
  cashFlow: 25,
  liquidity: 15,
  risk: 20,
  appreciation: 10
};

export const defaultObject: InvestmentObject = {
  id: "",
  name: "Новый объект",
  purchasePrice: 12000000,
  downPayment: 3000000,
  mortgageAmount: 9000000,
  mortgageRate: 15,
  mortgageTermYears: 20,
  monthlyMortgagePayment: 118500,
  expectedMonthlyRent: 105000,
  vacancyMonthsPerYear: 1,
  monthlyOperatingExpenses: 18000,
  taxPercent: 6,
  startupCosts: 700000,
  expectedAnnualAppreciation: 6,
  liquidity: 7,
  locationQuality: 8,
  tenantRisk: 4,
  capexRisk: 4,
  createdAt: ""
};

export function calculateMetrics(
  object: InvestmentObject,
  weights: ScoreWeights = defaultWeights
): InvestmentMetrics {
  const grossAnnualRent = object.expectedMonthlyRent * 12;
  const vacancyLoss = object.expectedMonthlyRent * clamp(object.vacancyMonthsPerYear, 0, 12);
  const rentAfterVacancy = grossAnnualRent - vacancyLoss;
  const operatingExpenses = object.monthlyOperatingExpenses * 12;
  const tax = rentAfterVacancy * (object.taxPercent / 100);
  const netRentalIncome = rentAfterVacancy - operatingExpenses - tax;
  const annualMortgagePayments = object.monthlyMortgagePayment * 12;
  const annualCashFlow = netRentalIncome - annualMortgagePayments;
  const investedCapital = object.downPayment + object.startupCosts;
  const cashOnCashYield = investedCapital > 0 ? (annualCashFlow / investedCapital) * 100 : 0;
  const appreciationIncome = object.purchasePrice * (object.expectedAnnualAppreciation / 100);
  const totalYieldWithAppreciation =
    investedCapital > 0 ? ((annualCashFlow + appreciationIncome) / investedCapital) * 100 : 0;
  const paybackYears = annualCashFlow > 0 ? investedCapital / annualCashFlow : null;

  const tenantRisk = clamp(object.tenantRisk, 1, 10);
  const capexRisk = clamp(object.capexRisk, 1, 10);
  const locationBuffer = 11 - clamp(object.locationQuality, 1, 10);
  const riskScore = clamp((tenantRisk * 0.4 + capexRisk * 0.4 + locationBuffer * 0.2) * 10, 0, 100);

  const yieldScore = normalize(cashOnCashYield, -10, 18);
  const cashFlowScore = normalize(annualCashFlow / 12, -100000, 120000);
  const liquidityScore = clamp(object.liquidity, 1, 10) * 10;
  const riskComponent = 100 - riskScore;
  const appreciationScore = normalize(object.expectedAnnualAppreciation, 0, 12);
  const weightTotal = Object.values(weights).reduce((sum, value) => sum + Math.max(value, 0), 0) || 1;

  const balanceScore =
    (yieldScore * Math.max(weights.yield, 0) +
      cashFlowScore * Math.max(weights.cashFlow, 0) +
      liquidityScore * Math.max(weights.liquidity, 0) +
      riskComponent * Math.max(weights.risk, 0) +
      appreciationScore * Math.max(weights.appreciation, 0)) /
    weightTotal;

  return {
    grossAnnualRent,
    vacancyLoss,
    netRentalIncome,
    annualMortgagePayments,
    annualCashFlow,
    investedCapital,
    cashOnCashYield,
    appreciationIncome,
    totalYieldWithAppreciation,
    paybackYears,
    riskScore,
    balanceScore: clamp(balanceScore, 0, 100)
  };
}

function normalize(value: number, min: number, max: number) {
  return clamp(((value - min) / (max - min)) * 100, 0, 100);
}

export function getSignal(value: number, good: number, warning: number, inverse = false) {
  if (inverse) {
    if (value <= good) return "green";
    if (value <= warning) return "yellow";
    return "red";
  }

  if (value >= good) return "green";
  if (value >= warning) return "yellow";
  return "red";
}
