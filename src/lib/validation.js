// Accepts institutional addresses such as student@iiuc.ac.bd,
// including subdomains of ac.bd, and rejects lookalike domains.
export function isAcBdEmail(email) {
  return /^[^\s@]+@([a-z0-9-]+\.)*ac\.bd$/i.test(email?.trim() || "");
}

export const DOMAIN_HELP =
  "Use your institutional email ending in .ac.bd (for example, name@iiuc.ac.bd).";