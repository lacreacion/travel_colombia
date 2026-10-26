export interface SubcategoryPlace {
  id: string;
  nombre: string;
  subcategoria: string;
  ciudad: string;
  descripcionCorta: string;
  descripcionDetallada: string;
  imagenes: string[];
  horario: string;
  recomendaciones: string;
  coordenadas?: { lat: number; lng: number };
  link: string;
}

export interface CommentItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
}

export interface FilterBusinessItem {
  id: string;
  name: string;
  category: 'hoteles' | 'restaurantes' | 'museos_parques' | 'geniales';
  city: string;
  address: string;
  rating: number;
  reviewsCount: number;
  images: [string, string, string];
  link: string;
  phone?: string;
  latitude?: number;
  longitude?: number;
  // Hoteles / Alojamientos
  hotelType?: 'Hoteles' | 'Airbnb' | 'Hostal' | 'Moteles';
  guests?: number;
  spaPool?: boolean;
  topRated?: boolean;
  price?: number;
  pets?: boolean;
  ac?: boolean;
  parking?: boolean;
  // Restaurantes
  liveMusic?: boolean;
  goodView?: boolean;
  romantic?: boolean;
  family?: boolean;
  themed?: string;
  countrySpecialty?: string;
  vegetarian?: boolean;
  typical?: boolean;
  fastFood?: string;
  // Museos / Parques
  openNow?: boolean;
  free?: boolean;
  placeType?: 'Museos' | 'Parques' | 'Parque Zoológico' | 'Sitios Históricos';
  // Sitios Geniales
  coolType?: 'Bar' | 'Restaurante' | 'Comida' | 'Parque' | 'Museo' | 'Zoológico' | 'Recomendaciones';
  recommended?: boolean;
  comments?: CommentItem[];
}

export const CATEGORIAS_BLOQUE_AQUI = [
  {
    id: 'sitio-historico',
    nombre: 'Sitio Histórico',
    colorBg: 'from-amber-600 to-amber-700',
    colorBorder: 'border-amber-500',
    colorText: 'text-amber-400',
    subcategorias: ['Museos', 'Monumentos', 'Iglesias', 'Plazas', 'Calles Patrimoniales'],
  },
  {
    id: 'caminatas',
    nombre: 'Caminatas',
    colorBg: 'from-emerald-600 to-emerald-700',
    colorBorder: 'border-emerald-500',
    colorText: 'text-emerald-400',
    subcategorias: ['Senderismo', 'Miradores', 'Ríos y Lagos'],
  },
  {
    id: 'atractivos',
    nombre: 'Atractivos',
    colorBg: 'from-violet-600 to-violet-700',
    colorBorder: 'border-violet-500',
    colorText: 'text-violet-400',
    subcategorias: ['Parques', 'Parques Extremos', 'Calles Turísticas', 'Cine', 'Teatro', 'Bares'],
  },
  {
    id: 'alojamiento',
    nombre: 'Alojamiento',
    colorBg: 'from-blue-600 to-blue-700',
    colorBorder: 'border-blue-500',
    colorText: 'text-blue-400',
    subcategorias: ['Hoteles', 'Hostales', 'Airbnb', 'Moteles'],
  },
];

const IMAGENES_POOL = {
  museo: [
    'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=900&q=70',
  ],
  monumento: [
    'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1590089415690-e44075252f9b?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=70',
  ],
  iglesia: [
    'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1548625361-16eb183b5f9d?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=900&q=70',
  ],
  plaza: [
    'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=70',
  ],
  callesPatrimoniales: [
    'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=900&q=70',
  ],
  senderismo: [
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=70',
  ],
  miradores: [
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=70',
  ],
  riosLagos: [
    'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=70',
  ],
  parques: [
    'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=900&q=70',
  ],
  parquesExtremos: [
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=70',
  ],
  callesTuristicas: [
    'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=70',
  ],
  cineTeatro: [
    'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1514306191717-452ec28c7814?auto=format&fit=crop&w=900&q=70',
  ],
  bares: [
    'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=70',
  ],
  hoteles: [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1582719478250-c89cae48b1b2?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1611892440505-427690e20c38?auto=format&fit=crop&w=900&q=70',
  ],
  hostales: [
    'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=70',
  ],
  airbnb: [
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=70',
  ],
  moteles: [
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1582719478250-c89cae48b1b2?auto=format&fit=crop&w=900&q=70',
  ],
  restaurantes: [
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=70',
  ],
};

function getImagesForSubcategory(sub: string): string[] {
  const s = sub.toLowerCase();
  if (s.includes('museo')) return IMAGENES_POOL.museo;
  if (s.includes('monumento')) return IMAGENES_POOL.monumento;
  if (s.includes('iglesia')) return IMAGENES_POOL.iglesia;
  if (s.includes('plaza')) return IMAGENES_POOL.plaza;
  if (s.includes('patrimon')) return IMAGENES_POOL.callesPatrimoniales;
  if (s.includes('senderismo')) return IMAGENES_POOL.senderismo;
  if (s.includes('mirador')) return IMAGENES_POOL.miradores;
  if (s.includes('río') || s.includes('rio') || s.includes('lago')) return IMAGENES_POOL.riosLagos;
  if (s.includes('extremo')) return IMAGENES_POOL.parquesExtremos;
  if (s.includes('parque')) return IMAGENES_POOL.parques;
  if (s.includes('turística') || s.includes('turistica')) return IMAGENES_POOL.callesTuristicas;
  if (s.includes('cine') || s.includes('teatro')) return IMAGENES_POOL.cineTeatro;
  if (s.includes('bar')) return IMAGENES_POOL.bares;
  if (s.includes('hotel')) return IMAGENES_POOL.hoteles;
  if (s.includes('hostal')) return IMAGENES_POOL.hostales;
  if (s.includes('airbnb')) return IMAGENES_POOL.airbnb;
  if (s.includes('motel')) return IMAGENES_POOL.moteles;
  return IMAGENES_POOL.monumento;
}

export function getPlacesForSubcategory(subcategoria: string, ciudad: string): SubcategoryPlace[] {
  const images = getImagesForSubcategory(subcategoria);

  const baseNames: Record<string, string[]> = {
    'Museos': [
      `Museo del Oro y Cultura de ${ciudad}`,
      `Museo de Arte Moderno ${ciudad}`,
      `Casa Museo Histórica de la Independencia`,
      `Museo Arqueológico Ancestral ${ciudad}`
    ],
    'Monumentos': [
      `Monumento a los Fundadores de ${ciudad}`,
      `Torre del Reloj y Bicentenario`,
      `Estatua de los Héroes Libertadores`,
      `Monumento al Cacique Ancestral`
    ],
    'Iglesias': [
      `Catedral Primada San Jerónimo de ${ciudad}`,
      `Basílica Menor del Sagrado Corazón`,
      `Santuario de Nuestra Señora de la Peña`,
      `Capilla Colonial de los Agustinos`
    ],
    'Plazas': [
      `Plaza Mayor Central de ${ciudad}`,
      `Plaza del Parque Bicentenario`,
      `Plazoleta de los Artesanos y Sabores`,
      `Plaza de la Tradición y la Música`
    ],
    'Calles Patrimoniales': [
      `Calle de los Balcones Floridos`,
      `Camino Real Histórico de ${ciudad}`,
      `Pasaje de los Fundadores y Telares`,
      `Carrera Colonial de las Sombrillas`
    ],
    'Senderismo': [
      `Sendero Ecológico Niebla y Robledales`,
      `Ruta Ancestral de las Cascadas`,
      `Travesía Cañón Verde de ${ciudad}`,
      `Camino del Bosque de Palmas Nativas`
    ],
    'Miradores': [
      `Mirador Cerro Panorámico de ${ciudad}`,
      `Mirador de las Estrellas y Valles`,
      `Balcón del Sol y Cordillera`,
      `Mirador Viento Sagrado 360°`
    ],
    'Ríos y Lagos': [
      `Laguna Esmeralda de los Andes`,
      `Río Cristalino y Pozas Naturales`,
      `Represa Azul y Muelle Turístico`,
      `Cascada El Salto Mágico de ${ciudad}`
    ],
    'Parques': [
      `Parque Metropolitano y Lago Central`,
      `Jardín Botánico y Orquídeas de ${ciudad}`,
      `Parque Temático de la Biodiversidad`,
      `Parque Infantil de Aventura y Bosque`
    ],
    'Parques Extremos': [
      `Parque Aéreo Canopia y Tirolesa`,
      `Roca Parque de Escalada y Rapel`,
      `Circuito Extremo Buggies y Barro`,
      `Parapente y Vuelo Libre Valle ${ciudad}`
    ],
    'Calles Turísticas': [
      `Bulevar Gastronómico y Luz de ${ciudad}`,
      `Paseo Peatonal del Café y Arte`,
      `Calle de los Murales y Bohemia`,
      `Avenida de las Terrazas del Río`
    ],
    'Cine': [
      `Cine Domo Planetario y Arte`,
      `Cinemateca de Verano ${ciudad}`,
      `Cineplex Gran Colombia`,
      `Cine Club Independiente de la Villa`
    ],
    'Teatro': [
      `Teatro Municipal Mayor ${ciudad}`,
      `Teatro al Aire Libre Los Comuneros`,
      `Sala Experimental de Ópera y Danza`,
      `Teatro de las Luces y Tradición`
    ],
    'Bares': [
      `Rooftop Bar Vista 360 ${ciudad}`,
      `Cervecería Artesanal Cordillera`,
      `Bar Tropical & Café Rumbero`,
      `Lounge Coctelería del Centro`
    ],
    'Hoteles': [
      `Hotel Gran Resort Boutique ${ciudad}`,
      `Hotel Campestre Las Heliconias`,
      `Grand Plaza Hotel & Spa`,
      `Hotel Colonial San Martín`
    ],
    'Hostales': [
      `Hostal Mochileros & Casa Viajera`,
      `Eco Hostal Verde ${ciudad}`,
      `Nomad Backpackers & Coffee`,
      `Hostal Raíces Andinas`
    ],
    'Airbnb': [
      `Loft Panorámico con Jacuzzi Privado`,
      `Villa Campestre con Piscina Climatizada`,
      `Apartamento Moderno en Zona Rosa ${ciudad}`,
      `Glamping Domo Bajo las Estrellas`
    ],
    'Moteles': [
      `Motel Suites del Cielo & Jacuzzi`,
      `Auto Hotel La Reserva VIP`,
      `Suites Fantasía y Sauna Privado`,
      `Motel El Olimpo ${ciudad}`
    ],
  };

  const titles = baseNames[subcategoria] || [
    `Experiencia Destacada de ${subcategoria}`,
    `Atractivo Exclusivo en ${ciudad}`,
    `Rincón Turístico de ${subcategoria}`,
    `Destino Recomendado en ${ciudad}`,
  ];

  return titles.map((nombre, idx) => ({
    id: `${ciudad.toLowerCase()}-${subcategoria.toLowerCase()}-${idx + 1}`,
    nombre,
    subcategoria,
    ciudad,
    descripcionCorta: 'Una experiencia recomendada para tu próxima escapada.',
    descripcionDetallada: `Descubre ${nombre}, uno de los lugares más representativos de ${ciudad}. Ofrece instalaciones cómodas, guías expertos y un ambiente seguro rodeado de la calidez local.`,
    imagenes: [
      images[idx % images.length],
      images[(idx + 1) % images.length],
      images[(idx + 2) % images.length],
    ],
    horario: '8:00 a.m. - 5:00 p.m.',
    recomendaciones: 'Horario sugerido: 8:00 a.m. - 5:00 p.m. Lleva hidratación, ropa cómoda y protector solar. Cuida el entorno natural.',
    link: 'https://colombia.travel',
  }));
}

export const MOCK_BUSINESSES: FilterBusinessItem[] = [
  // --- HOTELES / ALOJAMIENTOS ---
  {
    id: 'biz-hotel-1',
    name: 'Grand Hyatt Luxury & Spa',
    category: 'hoteles',
    hotelType: 'Hoteles',
    city: 'Bogotá',
    address: 'Calle 24A # 57-60, Salitre',
    rating: 4.9,
    reviewsCount: 342,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1582719478250-c89cae48b1b2?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1611892440505-427690e20c38?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://booking.com',
    phone: '+57 1 6541234',
    guests: 4,
    spaPool: true,
    topRated: true,
    price: 520000,
    pets: true,
    ac: true,
    parking: true,
    comments: [
      { id: 'c1', author: 'Valentina Restrepo', rating: 5, date: 'Hace 3 días', comment: 'El spa y la piscina climatizada son inigualables. El servicio 10/10.' },
      { id: 'c2', author: 'Carlos Mendoza', rating: 4.8, date: 'Hace 1 semana', comment: 'Excelente ubicación cerca del aeropuerto y habitaciones muy silenciosas.' }
    ]
  },
  {
    id: 'biz-hotel-2',
    name: 'Hotel Boutique Casa Medina',
    category: 'hoteles',
    hotelType: 'Hoteles',
    city: 'Bogotá',
    address: 'Carrera 7 # 69A-22, Zona G',
    rating: 4.9,
    reviewsCount: 215,
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae48b1b2?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://fourseasons.com',
    phone: '+57 1 3257900',
    guests: 2,
    spaPool: true,
    topRated: true,
    price: 850000,
    pets: true,
    ac: true,
    parking: true,
    comments: [
      { id: 'c3', author: 'Sofía Gomez', rating: 5, date: 'Hace 5 días', comment: 'Arquitectura colonial única y el mejor café de bienvenida.' }
    ]
  },
  {
    id: 'biz-airbnb-1',
    name: 'Loft Moderno con Vista Panorámica',
    category: 'hoteles',
    hotelType: 'Airbnb',
    city: 'Bogotá',
    address: 'Carrera 13 # 85-20, Chapinero Alto',
    rating: 4.8,
    reviewsCount: 128,
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://airbnb.com',
    guests: 2,
    spaPool: false,
    topRated: true,
    price: 180000,
    pets: true,
    ac: true,
    parking: true,
    comments: [
      { id: 'c4', author: 'Felipe Ruiz', rating: 5, date: 'Hace 2 semanas', comment: 'Vista espectacular a los cerros orientales y muy bien equipado.' }
    ]
  },
  {
    id: 'biz-hostal-1',
    name: 'Botánico Eco Hostel & Rooftop',
    category: 'hoteles',
    hotelType: 'Hostal',
    city: 'Bogotá',
    address: 'Calle 12D # 3-22, La Candelaria',
    rating: 4.7,
    reviewsCount: 410,
    images: [
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://instagram.com',
    guests: 6,
    spaPool: false,
    topRated: true,
    price: 65000,
    pets: false,
    ac: false,
    parking: false,
    comments: [
      { id: 'c5', author: 'Lucas Silva', rating: 4.8, date: 'Ayer', comment: 'El mejor ambiente para conocer viajeros internacionales en Bogotá.' }
    ]
  },
  {
    id: 'biz-hotel-med-1',
    name: 'Hotel The Charlee El Poblado',
    category: 'hoteles',
    hotelType: 'Hoteles',
    city: 'Medellín',
    address: 'Calle 9A # 37-16, Parque Lleras',
    rating: 4.9,
    reviewsCount: 390,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1582719478250-c89cae48b1b2?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1611892440505-427690e20c38?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://thecharlee.com',
    phone: '+57 4 4444968',
    guests: 2,
    spaPool: true,
    topRated: true,
    price: 490000,
    pets: true,
    ac: true,
    parking: true,
    comments: [
      { id: 'c6', author: 'Camila Montoya', rating: 5, date: 'Hace 4 días', comment: 'La piscina en el último piso con vista a Medellín es insuperable.' }
    ]
  },

  // --- RESTAURANTES ---
  {
    id: 'biz-rest-1',
    name: 'Criterión Restaurante Gourmet',
    category: 'restaurantes',
    city: 'Bogotá',
    address: 'Calle 69A # 5-75, Zona G',
    rating: 4.9,
    reviewsCount: 512,
    images: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://criterion.com.co',
    phone: '+57 1 3101377',
    liveMusic: true,
    goodView: true,
    romantic: true,
    family: true,
    themed: 'Musical',
    countrySpecialty: 'Francia',
    vegetarian: true,
    typical: false,
    topRated: true,
    comments: [
      { id: 'cr1', author: 'Mariana Duque', rating: 5, date: 'Hace 2 días', comment: 'El menú degustación de cocina francesa con toques locales fue inolvidable.' }
    ]
  },
  {
    id: 'biz-rest-2',
    name: 'Andrés D.C. Chía y Bogotá',
    category: 'restaurantes',
    city: 'Bogotá',
    address: 'Calle 82 # 12-21, Zona Rosa',
    rating: 4.8,
    reviewsCount: 1450,
    images: [
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://andrescarnederes.com',
    phone: '+57 1 8612233',
    liveMusic: true,
    goodView: false,
    romantic: false,
    family: true,
    themed: 'Fantasía',
    countrySpecialty: 'Colombia',
    vegetarian: false,
    typical: true,
    topRated: true,
    comments: [
      { id: 'cr2', author: 'Alejandro Pardo', rating: 5, date: 'Hace 1 semana', comment: 'Rumba, comida típica deliciosa y decoración extravagante que no se ve en ningún otro lado.' }
    ]
  },
  {
    id: 'biz-rest-3',
    name: 'Trattoria Il Filetto Roma',
    category: 'restaurantes',
    city: 'Bogotá',
    address: 'Carrera 5 # 69-26, Zona G',
    rating: 4.8,
    reviewsCount: 320,
    images: [
      'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://instagram.com',
    liveMusic: false,
    goodView: true,
    romantic: true,
    family: true,
    themed: 'Musical',
    countrySpecialty: 'Italia',
    vegetarian: true,
    typical: false,
    topRated: true,
  },
  {
    id: 'biz-rest-4',
    name: 'Osaka Nikkei Sushi & Robata',
    category: 'restaurantes',
    city: 'Bogotá',
    address: 'Carrera 13 # 85-25, Zona T',
    rating: 4.9,
    reviewsCount: 420,
    images: [
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://osakanikkei.com',
    liveMusic: false,
    goodView: true,
    romantic: true,
    family: false,
    themed: 'Oriental',
    countrySpecialty: 'Japón',
    vegetarian: true,
    typical: false,
    topRated: true,
  },
  {
    id: 'biz-rest-5',
    name: 'Taquería La Chingada CDMX',
    category: 'restaurantes',
    city: 'Bogotá',
    address: 'Calle 71 # 10-33, Quinta Camacho',
    rating: 4.7,
    reviewsCount: 290,
    images: [
      'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://instagram.com',
    liveMusic: true,
    goodView: false,
    romantic: false,
    family: true,
    themed: 'Animada',
    countrySpecialty: 'México',
    vegetarian: false,
    typical: false,
    fastFood: 'Burritos',
    topRated: true,
  },
  {
    id: 'biz-rest-fast-1',
    name: 'Burgers & Salchipapas Street Gourmet',
    category: 'restaurantes',
    city: 'Bogotá',
    address: 'Carrera 15 # 82-40, Zona Rosa',
    rating: 4.7,
    reviewsCount: 380,
    images: [
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://instagram.com',
    liveMusic: false,
    goodView: false,
    romantic: false,
    family: true,
    fastFood: 'Hamburguesa',
    countrySpecialty: 'Colombia',
    typical: true,
    topRated: true,
  },
  {
    id: 'biz-rest-fast-2',
    name: 'Arepas Rellenas & Empanadas El Cacique',
    category: 'restaurantes',
    city: 'Bogotá',
    address: 'Carrera 7 # 19-32, Centro',
    rating: 4.8,
    reviewsCount: 460,
    images: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://instagram.com',
    liveMusic: false,
    goodView: false,
    romantic: false,
    family: true,
    fastFood: 'Arepas rellenas',
    countrySpecialty: 'Colombia',
    typical: true,
    topRated: true,
  },

  // --- MUSEOS Y PARQUES ---
  {
    id: 'biz-mus-1',
    name: 'Museo del Oro del Banco de la República',
    category: 'museos_parques',
    placeType: 'Museos',
    city: 'Bogotá',
    address: 'Carrera 6 # 15-88, Parque Santander',
    rating: 4.9,
    reviewsCount: 1890,
    images: [
      'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://banrepcultural.org/bogota/museo-del-oro',
    openNow: true,
    free: false,
    comments: [
      { id: 'cm1', author: 'Daniela Castro', rating: 5, date: 'Ayer', comment: 'La balsa muisca de El Dorado y la sala de ofrendas te dejan sin palabras.' }
    ]
  },
  {
    id: 'biz-mus-2',
    name: 'Museo Botero (Donación Fernando Botero)',
    category: 'museos_parques',
    placeType: 'Museos',
    city: 'Bogotá',
    address: 'Calle 11 # 4-41, La Candelaria',
    rating: 4.9,
    reviewsCount: 1650,
    images: [
      'https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://banrepcultural.org',
    openNow: true,
    free: true,
    comments: [
      { id: 'cm2', author: 'Santiago Morales', rating: 5, date: 'Hace 4 días', comment: 'Entrada 100% gratuita y alberga obras de Picasso, Dalí y Botero. Joya total.' }
    ]
  },
  {
    id: 'biz-parq-1',
    name: 'Parque Metropolitano Simón Bolívar',
    category: 'museos_parques',
    placeType: 'Parques',
    city: 'Bogotá',
    address: 'Avenida Calle 53 y Calle 63',
    rating: 4.8,
    reviewsCount: 2200,
    images: [
      'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://idrd.gov.co',
    openNow: true,
    free: true,
  },
  {
    id: 'biz-zoo-1',
    name: 'Parque Zoológico y Bioparque Santacruz',
    category: 'museos_parques',
    placeType: 'Parque Zoológico',
    city: 'Bogotá',
    address: 'Kilómetro 9 Vía San Antonio del Tequendama',
    rating: 4.7,
    reviewsCount: 880,
    images: [
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://zoosantacruz.org',
    openNow: true,
    free: false,
  },
  {
    id: 'biz-hist-1',
    name: 'Plaza de Bolívar y Catedral Primada',
    category: 'museos_parques',
    placeType: 'Sitios Históricos',
    city: 'Bogotá',
    address: 'Carrera 7 # 11-10, Centro Histórico',
    rating: 4.9,
    reviewsCount: 3100,
    images: [
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1590089415690-e44075252f9b?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://catedraldebogota.org',
    openNow: true,
    free: true,
  },

  // --- SITIOS GENIALES ---
  {
    id: 'biz-genial-1',
    name: 'The Rooftop Sky Lounge & Bar',
    category: 'geniales',
    coolType: 'Bar',
    city: 'Bogotá',
    address: 'Calle 93B # 11A-84, Parque de la 93',
    rating: 4.9,
    reviewsCount: 650,
    images: [
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://instagram.com',
    recommended: true,
    topRated: true,
  },
  {
    id: 'biz-genial-2',
    name: 'Mirador Colpatria Nivel 48',
    category: 'geniales',
    coolType: 'Recomendaciones',
    city: 'Bogotá',
    address: 'Carrera 7 # 24-89, Torre Colpatria',
    rating: 4.8,
    reviewsCount: 1100,
    images: [
      'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://scotiabankcolpatria.com',
    recommended: true,
    topRated: true,
  },
  {
    id: 'biz-genial-3',
    name: 'Mercado del Chicó Food Hall',
    category: 'geniales',
    coolType: 'Comida',
    city: 'Bogotá',
    address: 'Carrera 11 # 93-08, Chicó',
    rating: 4.7,
    reviewsCount: 520,
    images: [
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://instagram.com',
    recommended: true,
    topRated: false,
  },
  {
    id: 'biz-genial-4',
    name: 'Parque de los Novios y Kayaks',
    category: 'geniales',
    coolType: 'Parque',
    city: 'Bogotá',
    address: 'Calle 63 # 45-10',
    rating: 4.8,
    reviewsCount: 930,
    images: [
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=700&q=70',
      'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=700&q=70',
    ],
    link: 'https://idrd.gov.co',
    recommended: true,
    topRated: true,
  },
];

export async function fetchCatalogBusinesses(city: string): Promise<FilterBusinessItem[]> {
  try {
    const res = await fetch(`/api/businesses?city=${encodeURIComponent(city)}`);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.businesses) && data.businesses.length > 0) {
        const mappedFromDb: FilterBusinessItem[] = data.businesses.map((b: any, idx: number) => ({
          id: b.id || `db-${idx}`,
          name: b.name,
          category: b.category === 'gastronomia' ? 'restaurantes' : 'hoteles',
          city: b.city || city,
          address: b.address || `${city}, Colombia`,
          rating: 4.8,
          reviewsCount: 85,
          images: [
            b.imageUrl || IMAGENES_POOL.hoteles[0],
            IMAGENES_POOL.hoteles[1],
            IMAGENES_POOL.hoteles[2],
          ],
          link: b.website || b.instagram || 'https://colombia.travel',
          phone: b.phone,
          hotelType: (b.accommodationType as any) || 'Hoteles',
          countrySpecialty: b.cuisineType || 'Colombia',
          price: 250000,
          guests: 2,
          spaPool: true,
          topRated: true,
          pets: true,
          ac: true,
          parking: true,
        }));
        // Merge DB businesses with mock items for that city
        const normalizedCity = city.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        const matchingMock = MOCK_BUSINESSES.filter(
          (m) => m.city.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') === normalizedCity
        );
        return [...mappedFromDb, ...matchingMock];
      }
    }
  } catch {
    // fallback to mock
  }

  // Filter or adapt mock businesses for this city
  const normalizedCity = city.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const exact = MOCK_BUSINESSES.filter(
    (b) => b.city.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') === normalizedCity
  );

  if (exact.length > 0) return exact;

  // Si no hay datos específicos registrados para esa ciudad aún, adaptar dinámicamente el catálogo mock para esa ciudad
  return MOCK_BUSINESSES.map((item) => ({
    ...item,
    id: `${city.toLowerCase()}-${item.id}`,
    city,
    name: item.name.replace('Bogotá', city).replace('Medellín', city),
    address: `${item.address.split(',')[0]}, ${city}`,
  }));
}

