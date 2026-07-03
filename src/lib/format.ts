export function formatCurrency(value: number, compact = false): string {

  if (!compact) {

    return new Intl.NumberFormat("en-US", {

      style: "currency",

      currency: "USD",

      maximumFractionDigits: 0,

    }).format(value);

  }

  const abs = Math.abs(value);

  if (abs >= 1_000_000_000) {

    const n = value / 1_000_000_000;

    return `$${Number.isInteger(n) ? n : n.toFixed(1)}B`;

  }

  if (abs >= 1_000_000) {

    const n = value / 1_000_000;

    return `$${Number.isInteger(n) ? n : n.toFixed(1)}M`;

  }

  if (abs >= 1_000) {

    const n = value / 1_000;

    return `$${Number.isInteger(n) ? n : n.toFixed(1)}K`;

  }

  return `$${value.toLocaleString("en-US")}`;

}

export function formatNumber(value: number, compact = false): string {
  return new Intl.NumberFormat("en-US", {
    notation: compact ? "compact" : "standard",
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatDate(value: string): string {
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function timeAgo(value: string): string {
  const diff = Date.now() - new Date(value).getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  return `${months} month${months > 1 ? "s" : ""} ago`;
}

export function initials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
