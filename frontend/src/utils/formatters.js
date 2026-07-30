export const formatTime = (isoString) => {
  if (!isoString) return '';
  try {
    const date = new Date(isoString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  } catch (e) {
    return isoString;
  }
};

export const formatDate = (isoString) => {
  if (!isoString) return '';
  try {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  } catch (e) {
    return isoString;
  }
};

export const formatDuration = (minutes) => {
  if (!minutes) return 'N/A';
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hrs}h ${mins}m`;
};

export const formatCurrency = (amount) => {
  if (amount === undefined || amount === null) return '$0';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(amount);
};

export const getAirlineTheme = (code) => {
  switch (code?.toUpperCase()) {
    case 'DL':
      return { bg: 'bg-red-50 text-red-700 border-red-200', name: 'Delta Air Lines', badge: 'DL' };
    case 'KL':
      return { bg: 'bg-sky-50 text-sky-700 border-sky-200', name: 'KLM Royal Dutch', badge: 'KL' };
    case 'AF':
      return { bg: 'bg-blue-50 text-blue-800 border-blue-200', name: 'Air France', badge: 'AF' };
    case 'UA':
      return { bg: 'bg-indigo-50 text-indigo-700 border-indigo-200', name: 'United Airlines', badge: 'UA' };
    case 'LH':
      return { bg: 'bg-amber-50 text-amber-800 border-amber-200', name: 'Lufthansa', badge: 'LH' };
    case 'BA':
      return { bg: 'bg-slate-100 text-slate-800 border-slate-300', name: 'British Airways', badge: 'BA' };
    default:
      return { bg: 'bg-slate-100 text-slate-700 border-slate-200', name: code || 'Airline', badge: code || 'AIR' };
  }
};
