export const DEFAULT_VIEW_DATE = '2026-12-14';
export const DEFAULT_BOOKING_DATE = '2026-12-16';
export const CURRENT_USER = 'Nam';

export function formatDateVN(isoDate) {
  if (!isoDate || typeof isoDate !== 'string') return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}

export function openNativePicker(event) {
  try {
    event.currentTarget.showPicker?.();
  } catch {
    // Ignore browsers that restrict showPicker()
  }
}
