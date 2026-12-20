const nombre = new Intl.NumberFormat("fr-FR");
const compact = new Intl.NumberFormat("fr-FR", { notation: "compact" });

export const formatNumber = (n) => nombre.format(Number(n ?? 0));
export const formatCompact = (n) => compact.format(Number(n ?? 0));

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
