export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
  }).format(price);
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
};

export const formatRating = (rating: number): string => {
  return rating.toFixed(1);
};

export const formatMetacritic = (score: number): string => {
  return score.toString();
};

export const getMetacriticColor = (score: number): string => {
  if (score >= 75) return 'text-green-500';
  if (score >= 50) return 'text-yellow-500';
  return 'text-red-500';
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};

export const getPlatformIcon = (platformName: string): string => {
  const lowerName = platformName.toLowerCase();
  if (lowerName.includes('playstation')) return '🎮';
  if (lowerName.includes('xbox')) return '🎮';
  if (lowerName.includes('pc')) return '💻';
  if (lowerName.includes('nintendo')) return '🎮';
  if (lowerName.includes('ios')) return '📱';
  if (lowerName.includes('android')) return '📱';
  return '🎮';
};
