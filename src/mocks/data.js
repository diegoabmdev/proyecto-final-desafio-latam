export const MOCK_USER = {
  id: 1,
  email: "demo@mercato.cl",
  picture: null,
};

export const MOCK_POSTS = [
  {
    id: 1,
    title: "iPhone 14 Pro 256GB",
    description:
      "En perfecto estado, con caja original y cargador. Batería al 94%. Comprado en retailer oficial, se vende por upgrade a modelo nuevo.",
    price: 680000,
    images: [
      "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=800&auto=format&fit=crop",
    ],
    location: "Santiago Centro",
    category: "electronica",
    created_at: "2026-06-10T10:00:00.000Z",
    user: MOCK_USER,
  },
  {
    id: 2,
    title: "MacBook Air M2 8GB 256GB",
    description:
      "Laptop en excelente estado, 8 meses de uso. Incluye cargador original MagSafe. Color Midnight. Sin ralladuras.",
    price: 950000,
    images: [
      "https://images.unsplash.com/photo-1542393545-10f5cde2c810?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ],
    location: "Providencia",
    category: "electronica",
    created_at: "2026-06-08T09:00:00.000Z",
    user: MOCK_USER,
  },
  {
    id: 3,
    title: "Sony WH-1000XM5 Negro",
    description:
      "Audífonos con cancelación de ruido activa, poco uso. Estuche original incluido. Autonomía de 30 horas.",
    price: 180000,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop",
    ],
    location: "Las Condes",
    category: "electronica",
    created_at: "2026-06-05T11:00:00.000Z",
    user: MOCK_USER,
  },
  {
    id: 4,
    title: "Samsung Galaxy Tab S8",
    description:
      "Tablet 11 pulgadas, 128GB, WiFi. Incluye funda oficial y S-Pen. Ideal para estudio y trabajo.",
    price: 320000,
    images: [
      "https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?w=800&auto=format&fit=crop",
    ],
    location: "Ñuñoa",
    category: "electronica",
    created_at: "2026-06-02T15:00:00.000Z",
    user: MOCK_USER,
  },
  {
    id: 5,
    title: "Silla Ergonómica de Oficina",
    description:
      "Silla con soporte lumbar ajustable, reposabrazos 4D y altura regulable. Ideal para home office. Apenas usada.",
    price: 95000,
    images: [
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&auto=format&fit=crop",
    ],
    location: "Ñuñoa",
    category: "hogar",
    created_at: "2026-06-07T14:00:00.000Z",
    user: MOCK_USER,
  },
  {
    id: 6,
    title: "Cafetera Nespresso Vertuo Pop",
    description:
      "Cafetera en buen estado con cápsulas de muestra incluidas. Funciona perfectamente. Color negro.",
    price: 55000,
    images: [
      "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?w=800&auto=format&fit=crop",
    ],
    location: "Santiago Centro",
    category: "hogar",
    created_at: "2026-06-03T08:00:00.000Z",
    user: MOCK_USER,
  },
  {
    id: 7,
    title: "Lámpara de Pie Estilo Nórdico",
    description:
      "Lámpara de pie 160cm de altura, base de madera maciza, pantalla de tela blanca. En perfecto estado.",
    price: 35000,
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop",
    ],
    location: "Vitacura",
    category: "hogar",
    created_at: "2026-05-28T16:00:00.000Z",
    user: MOCK_USER,
  },
  {
    id: 8,
    title: 'Bicicleta MTB 29" Shimano Altus',
    description:
      "Bicicleta de montaña rodado 29, 21 velocidades, frenos hidráulicos Shimano. Talla M. Poco uso, en muy buen estado.",
    price: 420000,
    images: [
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800&auto=format&fit=crop",
    ],
    location: "Maipú",
    category: "deportes",
    created_at: "2026-06-01T07:00:00.000Z",
    user: MOCK_USER,
  },
  {
    id: 9,
    title: "Tabla de Surf Funboard 7'2\"",
    description:
      "Tabla funboard en buen estado, con quillas y funda incluida. Perfecta para nivel intermedio.",
    price: 150000,
    images: [
      "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800&auto=format&fit=crop",
    ],
    location: "Valparaíso",
    category: "deportes",
    created_at: "2026-05-20T15:00:00.000Z",
    user: MOCK_USER,
  },
  {
    id: 10,
    title: "Raqueta de Pádel Head Evo",
    description:
      "Raqueta sin golpes ni deformaciones. Incluye funda protectora. Usada solo 6 meses en nivel recreativo.",
    price: 48000,
    images: [
      "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&auto=format&fit=crop",
    ],
    location: "La Florida",
    category: "deportes",
    created_at: "2026-05-15T12:00:00.000Z",
    user: MOCK_USER,
  },
  {
    id: 11,
    title: "Chaqueta The North Face Talla M",
    description:
      "Chaqueta cortaviento e impermeable, talla M. Color azul marino. Excelente estado, lavada y lista para usar.",
    price: 65000,
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&auto=format&fit=crop",
    ],
    location: "Providencia",
    category: "ropa",
    created_at: "2026-06-09T13:00:00.000Z",
    user: MOCK_USER,
  },
  {
    id: 12,
    title: "Zapatillas Nike Air Max 270 T42",
    description:
      "Zapatillas en muy buen estado, talla 42 EUR. Poco uso, sin manchas ni desgaste visible en la suela.",
    price: 55000,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop",
    ],
    location: "Santiago Centro",
    category: "ropa",
    created_at: "2026-06-06T10:00:00.000Z",
    user: MOCK_USER,
  },
];
