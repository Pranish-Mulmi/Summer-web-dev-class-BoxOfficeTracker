export const calculateROI = (budget, revenue) => {
  if (budget === 0) return 0;
  return (((revenue - budget) / budget) * 100).toFixed(2);
};

export const getROIBadgeColor = (roi) => {
  const roiNum = parseFloat(roi);
  if (roiNum >= 100) return "bg-green-500";
  if (roiNum >= 0) return "bg-yellow-500";
  return "bg-red-500";
};

export const formatCurrency = (value) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
};
