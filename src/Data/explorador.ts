export interface LugarExplorador {
  id: string;
  nombre: string;
  descripcion: string;
  imagenes: string[];
  info: string;
}

export interface SubcategoriaExplorador {
  id: string;
  nombre: string;
  descripcion: string;
  imagen: string;
  lugares: LugarExplorador[];
}

export interface CategoriaExplorador {
  id: string;
  nombre: string;
  descripcion: string;
  imagen: string;
  subcategorias: SubcategoriaExplorador[];
}

const IMG = {
  museo: 'https://images.unsplash.com/photo-1565060169194-1425c1f4e66a?auto=format&fit=crop&w=800&q=60',
  monumento: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=60',
  iglesia: 'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=60',
  plaza: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=60',
  senderismo: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=60',
  cascada: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60',
  mirador: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=60',
  rio: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=800&q=60',
  alojamiento: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=60',
  cabana: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=60',
  parapente: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60',
  escalada: 'https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&w=800&q=60',
  camping: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=60',
  canopy: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60',
};

function crearLugares(baseId: string, nombres: string[], imagen: string): LugarExplorador[] {
  return nombres.map((nombre, index) => ({
    id: `${baseId}-${index + 1}`,
    nombre,
    descripcion: 'Una experiencia recomendada para tu próxima escapada.',
    imagenes: [imagen, IMG.senderismo, IMG.mirador],
    info: 'Horario sugerido: 8:00 a.m. - 5:00 p.m. Lleva hidratación, ropa cómoda y protector solar. Confirma disponibilidad con operadores locales antes de salir.',
  }));
}

function crearSubcategoria(
  id: string,
  nombre: string,
  descripcion: string,
  imagen: string,
  nombresLugares: string[]
): SubcategoriaExplorador {
  return { id, nombre, descripcion, imagen, lugares: crearLugares(id, nombresLugares, imagen) };
}

export const CATEGORIAS_EXPLORADOR: CategoriaExplorador[] = [
  {
    id: 'sitios-historicos',
    nombre: 'Sitios históricos',
    descripcion: 'Patrimonio, historia y cultura cerca de la ciudad.',
    imagen: IMG.monumento,
    subcategorias: [
      crearSubcategoria('museos', 'Museos', 'Colecciones y memoria local.', IMG.museo, [
        'Museo de Arte Local', 'Museo del Oro y la Historia', 'Casa Museo Colonial', 'Museo Interactivo',
      ]),
      crearSubcategoria('monumentos', 'Monumentos', 'Símbolos que cuentan la historia.', IMG.monumento, [
        'Monumento Central', 'Estatua del Libertador', 'Torre Histórica', 'Puente de Piedra',
      ]),
      crearSubcategoria('iglesias', 'Iglesias', 'Arquitectura religiosa y tradición.', IMG.iglesia, [
        'Catedral Principal', 'Capilla de la Montaña', 'Iglesia de San Pedro', 'Santuario del Valle',
      ]),
      crearSubcategoria('plazas', 'Plazas y centros', 'Vida local y arquitectura colonial.', IMG.plaza, [
        'Plaza Mayor', 'Plaza de Mercado', 'Parque Central Histórico', 'Callejón Colonial',
      ]),
      crearSubcategoria('casas-coloniales', 'Casas coloniales', 'Arquitectura tradicional conservada.', IMG.plaza, [
        'Casa de la Cultura', 'Casona del Centro', 'Casa del Fundador', 'Balcón Colonial',
      ]),
      crearSubcategoria('fortalezas', 'Fortalezas', 'Defensas históricas y miradores.', IMG.monumento, [
        'Fuerte de la Colina', 'Castillo del Río', 'Baluarte Antiguo', 'Batería del Puerto',
      ]),
      crearSubcategoria('arqueologia', 'Zonas arqueológicas', 'Vestigios de culturas ancestrales.', IMG.iglesia, [
        'Parque de las Piedras', 'Terrazas Ancestrales', 'Tumba de los Caciques', 'Petroglifos del Valle',
      ]),
      crearSubcategoria('calles-patrimonio', 'Calles patrimoniales', 'Recorridos con historia viva.', IMG.museo, [
        'Calle de los Artesanos', 'Pasaje de la Independencia', 'Camino Real', 'Ruta de los Balcones',
      ]),
    ],
  },
  {
    id: 'caminatas',
    nombre: 'Caminatas',
    descripcion: 'Senderos, cascadas y miradores para recorrer a pie.',
    imagen: IMG.senderismo,
    subcategorias: [
      crearSubcategoria('senderismo', 'Senderismo', 'Rutas ecológicas guiadas.', IMG.senderismo, [
        'Sendero del Bosque', 'Camino de los Farallones', 'Ruta Ecológica Andina', 'Sendero de Niebla',
      ]),
      crearSubcategoria('cascadas', 'Cascadas', 'Caídas de agua y pozos cristalinos.', IMG.cascada, [
        'Cascada Escondida', 'Salto del Río Claro', 'Cascada Gemela', 'Velo de Novia',
      ]),
      crearSubcategoria('miradores', 'Miradores', 'Las mejores vistas del paisaje.', IMG.mirador, [
        'Mirador de la Cruz', 'Mirador del Valle', 'Piedra del Sol', 'Alto de las Antenas',
      ]),
      crearSubcategoria('rios', 'Ríos y lagos', 'Aguas tranquilas para el descanso.', IMG.rio, [
        'Charco Azul', 'Río de las Piedras', 'Pozo de los Deseos', 'Laguna Serena',
      ]),
      crearSubcategoria('montanas', 'Montañas', 'Ascensos y paisajes de altura.', IMG.mirador, [
        'Cima del Amanecer', 'Pico del Fraile', 'Alto de la Cruz', 'Cuchilla del Viento',
      ]),
      crearSubcategoria('bosques', 'Bosques', 'Caminatas entre árboles y niebla.', IMG.senderismo, [
        'Bosque de Niebla', 'Sendero de los Helechos', 'Reserva del Roble', 'Bosque Silencioso',
      ]),
      crearSubcategoria('canones', 'Valles y cañones', 'Paredes y valles profundos.', IMG.cascada, [
        'Cañón del Río Verde', 'Valle de las Palmeras', 'Garganta del Viento', 'Desfiladero Alto',
      ]),
      crearSubcategoria('amaneceres', 'Amaneceres', 'Los mejores puntos para el amanecer.', IMG.mirador, [
        'Punta del Sol', 'Mirador del Alba', 'Cresta Dorada', 'Loma de la Luz',
      ]),
    ],
  },
  {
    id: 'atractivos',
    nombre: 'Atractivos',
    descripcion: 'Aventura y adrenalina para tu fuga.',
    imagen: IMG.parapente,
    subcategorias: [
      crearSubcategoria('parapente', 'Parapente', 'Vuela sobre paisajes únicos.', IMG.parapente, [
        'Vuelo sobre el Valle', 'Parapente al Atardecer', 'Despegue La Cumbre', 'Vuelo en Tándem',
      ]),
      crearSubcategoria('escalada', 'Escalada', 'Rocas y vías para todos los niveles.', IMG.escalada, [
        'Paredes de Roca', 'Escalada Deportiva', 'Bloque del Gigante', 'Vía de los Cóndores',
      ]),
      crearSubcategoria('camping', 'Camping', 'Noches de estrellas y fogata.', IMG.camping, [
        'Camping bajo las Estrellas', 'Zona de Carpatas del Río', 'Campamento del Bosque', 'Noche de Fogata',
      ]),
      crearSubcategoria('canopy', 'Canopy', 'Tirolesas entre copas de árboles.', IMG.canopy, [
        'Canopy entre Árboles', 'Tirolesa del Cañón', 'Vuelo del Bosque', 'Circuito de Cuerdas',
      ]),
      crearSubcategoria('rapel', 'Rápel', 'Descensos por cascadas y roca.', IMG.escalada, [
        'Descenso de la Cascada', 'Rápel del Farallón', 'Pared Vertical', 'Caída de Agua Extrema',
      ]),
      crearSubcategoria('ciclomontanismo', 'Ciclomontañismo', 'Rutas en bici por montaña.', IMG.senderismo, [
        'Ruta de los Cerros', 'Descenso del Valle', 'Trocha del Café', 'Circuito de la Mesa',
      ]),
      crearSubcategoria('cabalgatas', 'Cabalgatas', 'Recorridos a caballo por el campo.', IMG.parapente, [
        'Cabalgata al Atardecer', 'Paso por los Potreros', 'Ruta de los Llanos', 'Camino de los Arrieros',
      ]),
      crearSubcategoria('deportes-acuaticos', 'Deportes acuáticos', 'Ríos y lagos para la acción.', IMG.rio, [
        'Rafting de Aguas Blancas', 'Kayak del Río Claro', 'Paddle al Amanecer', 'Canotaje Familiar',
      ]),
    ],
  },
  {
    id: 'alojamiento',
    nombre: 'Alojamiento',
    descripcion: 'Dónde dormir en tu próxima escapada.',
    imagen: IMG.alojamiento,
    subcategorias: [
      crearSubcategoria('hoteles', 'Hoteles', 'Comodidad y servicio completo.', IMG.alojamiento, [
        'Hotel Vista al Valle', 'Hotel Boutique Central', 'Hotel Campestre del Sol', 'Hotel Mirador Real',
      ]),
      crearSubcategoria('hostales', 'Hostales', 'Económicos y con ambiente viajero.', IMG.alojamiento, [
        'Hostal del Caminante', 'Hostal Mochilero', 'Hostal La Plaza', 'Hostal del Río',
      ]),
      crearSubcategoria('airbnb', 'Airbnb', 'Apartamentos y casas completas.', IMG.alojamiento, [
        'Loft con Vista Panorámica', 'Apartamento del Centro', 'Casa de la Colina', 'Estudio del Bosque',
      ]),
      crearSubcategoria('glamping', 'Glamping', 'Naturaleza con lujo y comodidad.', IMG.camping, [
        'Domo bajo las Estrellas', 'Glamping del Lago', 'Burbuja del Bosque', 'Carpa Safari Premium',
      ]),
      crearSubcategoria('cabanas', 'Cabañas', 'Madera, chimenea y tranquilidad.', IMG.cabana, [
        'Cabaña del Pinar', 'Cabaña del Río Claro', 'Cabaña Familiar La Cumbre', 'Refugio de Montaña',
      ]),
      crearSubcategoria('fincas', 'Fincas', 'Espacios rurales para grupos.', IMG.cabana, [
        'Finca La Esperanza', 'Finca Cafetera El Roble', 'Hacienda del Valle', 'Finca Los Aromos',
      ]),
      crearSubcategoria('hospedajes-rurales', 'Hospedajes rurales', 'Experiencias con familias locales.', IMG.cabana, [
        'Casa Campesina Doña Rosa', 'Hospedaje del Abuelo', 'Casa de Adobe', 'Hospedaje La Colmena',
      ]),
      crearSubcategoria('resorts', 'Resorts', 'Todo incluido para desconectarse.', IMG.cascada, [
        'Resort del Lago Azul', 'Resort Spa de Montaña', 'Resort del Valle Verde', 'Paraíso Todo Incluido',
      ]),
    ],
  },
];
