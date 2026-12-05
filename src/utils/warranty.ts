export const WARRANTY_FEE = 950;

export const WARRANTY_POLICY_DETAILS = {
  activationPoints: [
    'The 1-Year Warranty starts from the date the customer first opens and unboxes the product.',
    'The customer must retain the purchase invoice and warranty confirmation.',
    'The warranty validity period is 12 months from the unboxing date.',
    'The customer may be required to provide proof of the unboxing date when making a warranty claim.',
  ],
  damageReportingPoints: [
    'Customers must inspect the product immediately after opening the package.',
    'If the product is found broken, physically damaged, or defective upon unboxing, contact our customer support team immediately and report the issue within 2 hours of delivery.',
    'Clear photographs and an unboxing video should be provided as supporting evidence.',
    'Damage complaints reported after the 2-hour reporting window will not be considered under our standard damage claim policy, subject to applicable consumer protection laws.',
  ],
  exclusions: [
    'Physical or body damage.',
    'Water damage.',
    'Short circuits caused by misuse, improper handling, or external factors.',
    'Accidental damage.',
    'Damage caused by unauthorized repairs or modifications.',
  ],
};

/**
 * Computes expiry date exactly 12 months from a YYYY-MM-DD unboxing date.
 */
export function calculateWarrantyExpiry(unboxingDate: string): string | undefined {
  const trimmed = unboxingDate.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return undefined;
  const [year, month, day] = trimmed.split('-').map(Number);
  const date = new Date(Date.UTC(year + 1, month - 1, day));
  if (Number.isNaN(date.getTime())) return undefined;
  return date.toISOString().slice(0, 10);
}

export function formatWarrantyDate(dateStr?: string): string {
  if (!dateStr) return 'Pending Unboxing Date';
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(dateStr)
    ? new Date(`${dateStr}T00:00:00`)
    : new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
