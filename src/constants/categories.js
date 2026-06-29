export const CATEGORIES = [
  { key: "electronica", label: "Electrónica", icon: "bi-laptop" },
  { key: "ropa", label: "Ropa", icon: "bi-bag" },
  { key: "hogar", label: "Hogar", icon: "bi-house" },
  { key: "deportes", label: "Deportes", icon: "bi-bicycle" },
  { key: "vehiculos", label: "Vehículos", icon: "bi-car-front" },
  { key: "otros", label: "Otros", icon: "bi-grid" },
];

export const CAT_LABELS = Object.fromEntries(
  CATEGORIES.map((c) => [c.key, c.label]),
);
