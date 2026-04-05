/** Format ISO string to readable date + time */
export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString('fr-FR', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

/** Format ISO string to readable date only */
export function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('fr-FR', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
}

/** Convert a JS Date to a datetime-local input string (YYYY-MM-DDTHH:mm) */
export function toInputDateTime(iso: string): string {
  return iso.slice(0, 16);
}

export function isPast(iso: string): boolean {
  return new Date(iso) < new Date();
}
