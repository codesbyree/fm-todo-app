export const getCardPosition = (index: number, total: number) => {
  if (index === 0) return "first";
  else if (index + 1 === total) return "last";
  return "middle";
};
