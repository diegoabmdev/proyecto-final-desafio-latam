export const formatPrice = (price) =>
  new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    minimumFractionDigits: 0,
  }).format(price);

export const getInitials = (email) =>
  (email?.split("@")[0] || "").slice(0, 2).toUpperCase();
