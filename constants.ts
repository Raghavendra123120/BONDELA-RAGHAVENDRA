
import { RiskProfile } from './types';

export const TABS = ['Risk Assessment', 'Portfolio Advisor', 'Market Insights'];

export const RISK_QUESTIONS = [
  {
    question: "What's your age range?",
    options: [
      { text: "18-30", score: 4 },
      { text: "31-45", score: 3 },
      { text: "46-60", score: 2 },
      { text: "60+", score: 1 },
    ],
  },
  {
    question: "What is your primary investment goal?",
    options: [
      { text: "Aggressive Growth", score: 4 },
      { text: "Moderate Growth", score: 3 },
      { text: "Income & Preservation", score: 2 },
      { text: "Capital Preservation", score: 1 },
    ],
  },
  {
    question: "How would you react if your portfolio lost 20% in a month?",
    options: [
      { text: "Invest more, it's a buying opportunity", score: 4 },
      { text: "Hold and wait for recovery", score: 3 },
      { text: "Sell some to cut losses", score: 2 },
      { text: "Sell everything", score: 1 },
    ],
  },
  {
    question: "What's your experience with investing?",
    options: [
      { text: "Expert", score: 4 },
      { text: "Experienced", score: 3 },
      { text: "Some knowledge", score: 2 },
      { text: "Beginner", score: 1 },
    ],
  },
];

export const RISK_PROFILE_DESCRIPTIONS: Record<RiskProfile, { title: string, description: string }> = {
  [RiskProfile.CONSERVATIVE]: {
    title: "Conservative Investor",
    description: "You prioritize capital preservation over high returns. Your portfolio will focus on low-risk assets like bonds and blue-chip stocks to provide stable, modest growth."
  },
  [RiskProfile.MODERATE]: {
    title: "Moderate Investor",
    description: "You seek a balance between risk and return. Your portfolio will be diversified across stocks and bonds to achieve steady growth while managing downside risk."
  },
  [RiskProfile.AGGRESSIVE]: {
    title: "Aggressive Investor",
    description: "You are comfortable with higher risk for the potential of higher returns. Your portfolio will be weighted towards growth stocks and other high-growth assets."
  },
  [RiskProfile.UNDEFINED]: {
    title: "Not Yet Assessed",
    description: "Complete the questionnaire to determine your risk profile and receive personalized advice."
  }
};
