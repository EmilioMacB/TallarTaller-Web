/**
 * Contenido de ejemplo para maquetar (Fase 2). Solo lo importa `index.ts`.
 * Metiche Lab es real (maqueta, pág. 4); años, tipos y fechas del resto son inventados.
 */
import type { ImageMetadata } from 'astro';
import type {
  GalleryImage,
  L,
  News,
  Paragraph,
  Project,
  RichText,
  SiteSettings,
  StudioPage,
} from './types';

const files = import.meta.glob<ImageMetadata>('../assets/mock/*.jpg', {
  eager: true,
  import: 'default',
});

function img(name: string, alt: L<string>, caption?: L<string>): GalleryImage {
  const image = files[`../assets/mock/${name}.jpg`];
  if (!image) throw new Error(`Imagen de mock no encontrada: ${name}.jpg`);
  return caption ? { image, alt, caption } : { image, alt };
}

/** Un párrafo de texto plano (sin itálicas ni enlaces). */
const p = (text: string): Paragraph => [{ text }];
const paragraphs = (...texts: string[]): RichText => texts.map(p);

const GDL: L<string> = { es: 'Guadalajara, México.', en: 'Guadalajara, Mexico.' };

// --- Metiche Lab: ficha completa ---------------------------------------------------------

const metichePhotos = [1, 2, 3, 4, 5, 6].map((n) =>
  img(`metiche-lab-fotografia-0${n}`, {
    es: `Metiche Lab, fotografía ${n}`,
    en: `Metiche Lab, photograph ${n}`,
  }),
);

const metiche: Project = {
  number: 18,
  name: 'Metiche Lab.',
  slug: 'metiche-lab',
  years: { start: 2023, end: 2024 },
  location: GDL,
  type: { es: 'Rehabilitación', en: 'Renovation' },
  summary: {
    es: 'Rehabilitación de vivienda moderna para albergar provisionalmente una fábrica de chocolate.',
    en: 'Renovation of a modernist house to temporarily host a chocolate factory.',
  },
  body: {
    es: paragraphs(
      'El proyecto consistió en la rehabilitación y modificación de una casa moderna construida alrededor de los años 60-70s en Guadalajara, adaptada para albergar provisionalmente una fábrica de chocolate.',
      'La casa se ubica en un predio en esquina, en un terreno de forma regular (23 x 15 metros) y construida en una sola planta. Rodeada por un jardín en ambos frentes y una reja baja de herrería que separaba la casa de la calle. Un techo voladizo (gesto característico identificable en la colonia) recibe y acompaña desde la calle al ingreso. Al interior, un techo bajo con vistas a un patio interno y una fuente de cantera amarilla dividen las áreas públicas de las privadas.',
      'En la fachada norte se encontraban 3 ejemplares de Ficus y en su fachada oriente un gran Laurel de la india, generando una segunda piel y brindando privacidad a la casa.',
      'Por motivos de seguridad se optó por bardear su perímetro, estableciendo estrategias y vínculos con la calle (alturas mesuradas, uso de celosías e iluminación exterior) para no generar espacios de peligro, el muro de la fachada norte permite el paso libre del techo voladizo, y dobla hacia el interior para generar un pequeño espacio para recibir.',
      'Al interior de los muros, la casa se abre y se vincula siempre hacia el exterior, generando espacios continuos entre patios y jardines. Se reforzó la estructura existente para hacer aperturas hacia el exterior, se removieron algunas losas para generar patios internos y se convirtieron algunas ventanas en puertas.',
      'Las habitaciones se adaptaron con materiales y acabados aptos para trabajos de cocina, estaciones de limpieza temporales e instalaciones removibles e independientes para albergar las operaciones de la fábrica.',
      'Una escalera al exterior en el patio trasero nos conduce a la azotea, un nuevo espacio útil de la casa que aprovecha las copas de los árboles y los pretiles perimetrales para generar privacidad, y conseguir un espacio abierto al cielo que promueve múltiples eventos.',
    ),
    // Traducción provisional para probar /en; el cliente dará la definitiva.
    en: paragraphs(
      'The project consisted of renovating and modifying a modernist house built around the 1960s–70s in Guadalajara, adapted to temporarily host a chocolate factory.',
      'The house sits on a regular corner lot (23 x 15 meters) and is built on a single level, surrounded by a garden on both fronts and a low wrought-iron fence that separated it from the street. A cantilevered roof, a characteristic gesture of the neighborhood, greets visitors and leads them from the street to the entrance. Inside, a low ceiling overlooking an inner courtyard and a yellow cantera stone fountain separate the public areas from the private ones.',
      'Three Ficus trees stood along the north façade and a large Indian laurel along the east façade, forming a second skin and giving the house privacy.',
      'For security reasons the perimeter was walled, with strategies that keep a dialogue with the street (measured heights, lattices and exterior lighting) to avoid creating unsafe spaces. The north wall lets the cantilevered roof pass freely and folds inward to create a small welcoming space.',
      'Within the walls, the house always opens up to the outside, creating continuous spaces between courtyards and gardens. The existing structure was reinforced to make openings, some slabs were removed to create inner courtyards and some windows became doors.',
      'The rooms were adapted with materials and finishes suited to kitchen work, temporary cleaning stations and removable, independent installations for the factory’s operations.',
      'An outdoor staircase in the back courtyard leads to the roof, a new usable space that takes advantage of the treetops and perimeter parapets for privacy, creating a space open to the sky for all kinds of events.',
    ),
  },
  credits: [
    { role: { es: 'Equipo', en: 'Team' }, names: 'Santiago Permansú, Luis Maciel' },
    { role: { es: 'Construcción', en: 'Construction' }, names: 'Tallar Taller' },
    {
      role: { es: 'Fotografías', en: 'Photographs' },
      names: 'Santiago Permansú, Valeria Sánchez, Luis Maciel',
    },
  ],
  photos: metichePhotos,
  drawings: [
    img(
      'metiche-lab-planta-baja',
      { es: 'Metiche Lab, planta baja', en: 'Metiche Lab, ground floor plan' },
      { es: 'Planta baja', en: 'Ground floor' },
    ),
    img(
      'metiche-lab-planta-azotea',
      { es: 'Metiche Lab, planta de azotea', en: 'Metiche Lab, roof plan' },
      { es: 'Planta de azotea', en: 'Roof plan' },
    ),
  ],
  cover: metichePhotos[0] ?? img('metiche-lab-fotografia-01', { es: 'Metiche Lab' }),
};

// --- Resto de proyectos: solo lo necesario para el menú y el Índice ----------------------

function stub(
  number: number,
  name: string,
  slug: string,
  start: number,
  type: L<string>,
  /** Slug de otro proyecto cuya foto se reusa (relleno sin imagen propia). */
  photoFrom = slug,
): Project {
  const cover = img(`${photoFrom}-fotografia-01`, {
    es: `${name}, fotografía 1`,
    en: `${name}, photograph 1`,
  });
  return {
    number,
    name,
    slug,
    years: { start },
    location: GDL,
    type,
    summary: { es: 'Texto de ejemplo.', en: 'Sample text.' },
    body: { es: [] },
    credits: [],
    photos: [cover],
    drawings: [],
    cover,
  };
}

const HOUSING: L<string> = { es: 'Vivienda', en: 'Housing' };
const INTERIOR: L<string> = { es: 'Interiorismo', en: 'Interior design' };
const RENOVATION: L<string> = { es: 'Rehabilitación', en: 'Renovation' };

export const projects: Project[] = [
  stub(16, 'Atelier Metiche', 'atelier-metiche', 2023, INTERIOR),
  stub(17, 'Estudio GL.', 'estudio-gl', 2023, INTERIOR),
  metiche,
  stub(22, 'Tallar Taller', 'tallar-taller', 2024, INTERIOR),
  stub(23, 'Proesa', 'proesa', 2024, RENOVATION),
  stub(25, 'M.A. 189', 'ma-189', 2024, HOUSING),
  stub(26, 'Solé 70', 'sole-70', 2024, HOUSING),
  stub(29, 'Barra Metiche', 'barra-metiche', 2025, INTERIOR),
  stub(31, 'Casa Huerta', 'casa-huerta', 2025, HOUSING),
  stub(32, 'M. Dieguez', 'm-dieguez', 2025, RENOVATION),
  stub(33, 'El viejo', 'el-viejo', 2025, RENOVATION),
  stub(34, 'A. Ortega', 'a-ortega', 2026, HOUSING),
  // Relleno inventado (2.7c): alarga la lista para probar su scroll. Quitar con contenido real.
  stub(36, 'Casa Tepic', 'casa-tepic', 2026, HOUSING, 'casa-huerta'),
  stub(37, 'Café Nido', 'cafe-nido', 2026, INTERIOR, 'barra-metiche'),
  stub(39, 'Patio Libertad', 'patio-libertad', 2026, RENOVATION, 'el-viejo'),
  stub(40, 'Taller Mezquitán', 'taller-mezquitan', 2026, INTERIOR, 'tallar-taller'),
  stub(41, 'Casa Chapalita', 'casa-chapalita', 2026, HOUSING, 'sole-70'),
  stub(43, 'Oficina Lafayette', 'oficina-lafayette', 2026, INTERIOR, 'estudio-gl'),
  stub(44, 'Edificio Juárez', 'edificio-juarez', 2026, RENOVATION, 'proesa'),
  stub(45, 'Casa Colomos', 'casa-colomos', 2026, HOUSING, 'a-ortega'),
  stub(47, 'Galería Analco', 'galeria-analco', 2026, INTERIOR, 'atelier-metiche'),
  stub(48, 'Vivienda Santa Tere', 'vivienda-santa-tere', 2026, HOUSING, 'ma-189'),
  stub(50, 'Local Providencia', 'local-providencia', 2026, INTERIOR, 'm-dieguez'),
  stub(51, 'Casa Zapopan', 'casa-zapopan', 2026, HOUSING, 'casa-huerta'),
];

// --- Noticias (en la maqueta la ficha repite el contenido de Metiche Lab) -----------------

export const news: News[] = [
  {
    title: { es: 'XIV Bienal Arq. Jal', en: '14th Jalisco Architecture Biennial' },
    slug: 'xiv-bienal-arquitectura-jalisco',
    date: '2025-10-15',
    location: GDL,
    summary: {
      es: 'Metiche Lab forma parte de la selección de proyectos de la 14va Bienal de Arquitectura de Jalisco.',
      en: 'Metiche Lab is part of the project selection of the 14th Jalisco Architecture Biennial.',
    },
    body: metiche.body,
    credits: [],
    photos: metichePhotos,
    drawings: [],
    cover: metiche.cover,
    relatedProject: 'metiche-lab',
  },
  {
    title: { es: 'Ateneo Tapatío' },
    slug: 'ateneo-tapatio',
    date: '2025-06-02',
    summary: { es: 'Texto de ejemplo.', en: 'Sample text.' },
    body: { es: [] },
    credits: [],
    photos: [],
    drawings: [],
    cover: metiche.cover,
  },
  {
    title: { es: '30° Concurso ARPAFIL', en: '30th ARPAFIL Competition' },
    slug: 'concurso-arpafil-30',
    date: '2024-11-20',
    summary: { es: 'Texto de ejemplo.', en: 'Sample text.' },
    body: { es: [] },
    credits: [],
    photos: [],
    drawings: [],
    cover: metiche.cover,
  },
];

// --- Páginas únicas ----------------------------------------------------------------------

export const studioPage: StudioPage = {
  title: { es: 'Tallar Taller' },
  body: {
    es: paragraphs(
      'Fundado en 2023, parte de la postura de entender la Arquitectura como un oficio. Un cúmulo de información e ideas aprendidas mediante la práctica, experiencia, estudio y reflexión.',
      'Como en todo oficio, el saber se transmite de generación en generación formando un legado. En este sentido nos gusta pensar que nuestro trabajo busca conservar, poner en valor y formar parte de una tradición arquitectónica, desde Guadalajara, México.',
      'El trabajo de Tallar Taller ha sido presentado como parte de la selección de proyectos de la 14va Bienal de Arquitectura de Jalisco.',
    ),
  },
};

export const siteSettings: SiteSettings = {
  email: 'info.tallartaller@gmail.com',
  instagram: 'tallar_taller',
  location: { es: 'Guadalajara, Jalisco. México.', en: 'Guadalajara, Jalisco. Mexico.' },
  tagline: { es: 'Taller de Arquitectura', en: 'Architecture Studio' },
  seo: {
    title: 'Tallar Taller',
    description: {
      es: 'Taller de arquitectura en Guadalajara, México.',
      en: 'Architecture studio in Guadalajara, Mexico.',
    },
    image: metiche.cover.image,
  },
};
