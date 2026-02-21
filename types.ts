
export enum RiskProfile {
  CONSERVATIVE = 'Conservative',
  MODERATE = 'Moderate',
  AGGRESSIVE = 'Aggressive',
  UNDEFINED = 'Not Yet Assessed'
}

export interface UserProfile {
  age: number;
  annualIncome: number;
  investmentAmount: number;
  investmentHorizon: number;
  riskProfile: RiskProfile;
}

export interface PortfolioAllocation {
  [assetClass: string]: number;
}

export interface GroundingChunk {
  web: {
    uri: string;
    title: string;
  };
}
