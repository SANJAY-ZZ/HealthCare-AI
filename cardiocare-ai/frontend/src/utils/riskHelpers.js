import { ADVICE } from '../constants/appText'

export const getRiskLevel = (riskScore) => {
  if (riskScore < 0.3) return 'low'
  if (riskScore <= 0.7) return 'medium'
  return 'high'
}

export const getRiskBadgeColors = (riskLevel) =>
  ({
    low: 'bg-[#D1FAE5] text-[#064E3B]',
    medium: 'bg-[#FEF9C3] text-[#713F12]',
    high: 'bg-[#FEE2E2] text-[#7F1D1D]',
  })[riskLevel] || 'bg-slate-200 text-slate-700'

export const getAdviceText = (riskLevel) => ADVICE[riskLevel] || ADVICE.medium
