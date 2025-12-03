export const calculateDiningInTotal = (transactions) => {
  return transactions
    .filter(t => t.type === 'dining-in')
    .reduce((sum, t) => sum + t.amount, 0);
};

export const calculateEatingOutTotal = (transactions) => {
  return transactions
    .filter(t => t.type === 'eating-out')
    .reduce((sum, t) => sum + t.amount, 0);
};

export const calculatePotentialSavings = (eatingOutTotal) => {
  return eatingOutTotal * 0.65;
};