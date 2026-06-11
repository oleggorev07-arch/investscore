export type InvestmentObject = {
  id: string;
  name: string;
  purchasePrice: number;
  downPayment: number;
  mortgageAmount: number;
  mortgageRate: number;
  mortgageTermYears: number;
  monthlyMortgagePayment: number;
  expectedMonthlyRent: number;
  vacancyMonthsPerYear: number;
  monthlyOperatingExpenses: number;
  taxPercent: number;
  startupCosts: number;
  expectedAnnualAppreciation: number;
  liquidity: number;
  locationQuality: number;
  tenantRisk: number;
  capexRisk: number;
  createdAt: string;
};

export type ScoreWeights = {
  yield: number;
  cashFlow: number;
  liquidity: number;
  risk: number;
  appreciation: number;
};

export type InvestmentMetrics = {
  grossAnnualRent: number;
  vacancyLoss: number;
  netRentalIncome: number;
  annualMortgagePayments: number;
  annualCashFlow: number;
  investedCapital: number;
  cashOnCashYield: number;
  appreciationIncome: number;
  totalYieldWithAppreciation: number;
  paybackYears: number | null;
  riskScore: number;
  balanceScore: number;
};
