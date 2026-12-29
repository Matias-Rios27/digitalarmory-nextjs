import type { CarouselSlide, Product, Review } from './types';

// Datos de ejemplo usados cuando Supabase no responde
export const seedCarouselSlides: CarouselSlide[] = [
  {
    id: 's1',
    tag: '¡NOS ADELANTAMOS AL CYBER!',
    title: 'CYBER CENTRALGAMER',
    subtitle: 'Descuentos de hasta 40% en Tarjetas RTX 4070 Ti, Mandos PS5 y Periféricos RGB.',
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=80',
    ctaText: 'Ver Ofertas Cyber',
    ctaLink: '/ofertas',
    gradient: 'from-purple-950 via-fuchsia-900 to-indigo-950',
    badge: 'Hasta 40% OFF'
  },
  {
    id: 's2',
    tag: 'RIGS DE ALTO RENDIMIENTO',
    title: 'PC ARMADAS ULTIMATE',
    subtitle: 'Computadores Gamer Ensamblados con RTX 4080 Super, Intel i9 y Refrigeración Líquida.',
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1200&q=80',
    ctaText: 'Explorar PC Armadas',
    ctaLink: '/pc-armadas',
    gradient: 'from-blue-950 via-cyan-950 to-[#0e172a]',
    badge: 'Garantía 2 Años'
  },
  {
    id: 's3',
    tag: 'HARDWARE & COMPONENTES',
    title: 'COMPONENTES PARA TU PC',
    subtitle: 'Procesadores, Memorias DDR5, SSDs NVMe de 7300MB/s y Fuentes Certificadas.',
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=1200&q=80',
    ctaText: 'Ver Componentes',
    ctaLink: '/componentes',
    gradient: 'from-[#0b192c] via-[#1e3e62] to-[#000000]',
    badge: 'Stock Inmediato'
  }
];

export const seedProducts: Product[] = [
  {
    id: 'p1',
    title: 'Mando para Playstation 5 DualSense White',
    category: 'mandos',
    price_regular: 59990,
    price_cash: 49000,
    image_url: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=800&q=80',
    description: 'Mando de playstation 5 original inalámbrico DualSense en color blanco.',
    specs: {
      'Peso': '280 g',
      'Conectividad': 'Bluetooth 5.1 / USB-C',
      'Batería': '1560 mAh recargable',
      'Compatibilidad': 'PS5, PC, Android, iOS'
    },
    is_deal: true,
    stock: 25
  },
  {
    id: 'p2',
    title: 'Ratón Gamer Wireless RGB 26K DPI',
    category: 'ratones',
    price_regular: 45990,
    price_cash: 37990,
    image_url: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80',
    description: 'Sensor óptico de alta precisión 26K DPI con iluminación RGB personalizable.',
    specs: {
      'DPI': '26000',
      'Peso': '63g',
      'Batería': '80 horas',
      'Sensor': 'PAW3395'
    },
    is_deal: true,
    stock: 15
  },
  {
    id: 'p3',
    title: 'Teclado Mecánico Switch Blue RGB',
    category: 'teclados',
    price_regular: 69990,
    price_cash: 54990,
    image_url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    description: 'Teclado mecánico completo con switches táctiles y chasis de aluminio pulido.',
    specs: {
      'Switch': 'Blue Táctil',
      'Retroiluminación': 'RGB Per-Key',
      'Conexión': 'Cable Trenzado USB'
    },
    is_deal: false,
    stock: 30
  },
  {
    id: 'p4',
    title: 'Audífonos Gamer Surround 7.1 RGB',
    category: 'audifonos',
    price_regular: 52990,
    price_cash: 42990,
    image_url: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
    description: 'Audio espacial 7.1 con almohadillas memory foam y micrófono con cancelación de ruido.',
    specs: {
      'Drivers': '50mm Neodimio',
      'Impedancia': '32 Ohm',
      'Cable': '2.2m'
    },
    is_deal: false,
    stock: 20
  },
  {
    id: 'p5',
    title: 'Monitor Gamer 27" 144Hz 1ms IPS Full HD',
    category: 'monitores',
    price_regular: 189900,
    price_cash: 159900,
    image_url: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
    description: 'Pantalla IPS Full HD de 27 pulgadas con tasa de refresco 144Hz y tiempo de respuesta de 1ms.',
    specs: {
      'Resolución': '1920x1080',
      'Refresco': '144Hz',
      'Panel': 'IPS G-Sync Compatible'
    },
    is_deal: true,
    stock: 12
  },
  {
    id: 'p6',
    title: 'Notebook Gamer RTX 4060 i7 16GB RAM',
    category: 'notebooks',
    price_regular: 999990,
    price_cash: 899990,
    image_url: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80',
    description: 'Potente notebook gamer equipado con procesador Intel i7 de 13a gen y gráfica NVIDIA RTX 4060.',
    specs: {
      'CPU': 'Core i7-13700H',
      'RAM': '16GB DDR5',
      'GPU': 'NVIDIA RTX 4060 8GB',
      'SSD': '1TB NVMe'
    },
    is_deal: false,
    stock: 8
  },
  {
    id: 'p7',
    title: 'Silla Gamer Ergonómica Reclinable 180° RGB',
    category: 'sillas',
    price_regular: 149990,
    price_cash: 124990,
    image_url: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=800&q=80',
    description: 'Silla gamer ergonómica de cuero sintético premium con cojín lumbar, cervical e iluminación RGB.',
    specs: {
      'Reclinación': '90° a 180°',
      'Pistón': 'Clase 4 de Gas',
      'Soporte Peso': 'Hasta 150 kg'
    },
    is_deal: true,
    stock: 10
  },
  {
    id: 'p8',
    title: 'Consola PlayStation 5 Slim Edición Digital',
    category: 'consolas',
    price_regular: 549990,
    price_cash: 489990,
    image_url: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80',
    description: 'Consola PS5 Slim ultra rápida con almacenamiento de 1TB SSD y tecnología de audio 3D.',
    specs: {
      'Almacenamiento': '1TB SSD M.2 Custom',
      'Resolución': 'Hasta 4K 120Hz',
      'Audio': 'Tempest 3D AudioTech'
    },
    is_deal: true,
    stock: 6
  },
  {
    id: 'p9',
    title: 'SSD NVMe M.2 2TB PCIe 4.0 7300MB/s',
    category: 'almacenamiento',
    price_regular: 139990,
    price_cash: 114990,
    image_url: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80',
    description: 'Unidad de estado sólido de ultra velocidad compatible con PC Gamer y expansión de PS5.',
    specs: {
      'Lectura': '7300 MB/s',
      'Escritura': '6600 MB/s',
      'Formato': 'M.2 2280 NVMe'
    },
    is_deal: false,
    stock: 22
  },
  {
    id: 'p10',
    title: 'Tarjetas de Video NVIDIA GeForce RTX 4070 Ti 12GB',
    category: 'componentes',
    price_regular: 849990,
    price_cash: 769990,
    image_url: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80',
    description: 'Placa de video de alta gama con tecnología DLSS 3 y Ray Tracing de última generación.',
    specs: {
      'Memoria': '12GB GDDR6X',
      'Conectores': '3x DisplayPort 1.4, 1x HDMI 2.1',
      'Fuente Recomendada': '750W Gold'
    },
    is_deal: true,
    stock: 5
  },
  {
    id: 'p11',
    title: 'PC Armada Cyber Beast RTX 4080 Super i9 32GB',
    category: 'pc-armadas',
    price_regular: 2499990,
    price_cash: 2199990,
    image_url: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=800&q=80',
    description: 'Computador gamer ensamblado para 4K Ultra con refrigeración líquida personalizada y chasis de cristal templado.',
    specs: {
      'Procesador': 'Intel Core i9-14900K',
      'Gráfica': 'NVIDIA RTX 4080 Super 16GB',
      'RAM': '32GB DDR5 6000MHz RGB',
      'Almacenamiento': '2TB SSD M.2 NVMe'
    },
    is_deal: true,
    stock: 3
  },
  {
    id: 'p12',
    title: 'Refrigeración Líquida ARGB 360mm Triple Fan',
    category: 'refrigeracion',
    price_regular: 119990,
    price_cash: 94990,
    image_url: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=800&q=80',
    description: 'Sistema de enfriamiento líquido AIO para procesadores de alto rendimiento con bomba silenciosa.',
    specs: {
      'Radiador': '360mm Aluminio',
      'Ventiladores': '3x 120mm ARGB PWM',
      'Sockets': 'Intel LGA1700 / AMD AM5'
    },
    is_deal: false,
    stock: 14
  }
];

export const seedReviews: Review[] = [
  {
    id: 'r1',
    product_id: 'p1',
    user_name: 'Matias Rios',
    rating: 4,
    comment: 'Llegó rota la caja pero esta buenísimo xd',
    created_at: new Date().toISOString()
  },
  {
    id: 'r2',
    product_id: 'p10',
    user_name: 'Gonzalo Gamer',
    rating: 5,
    comment: 'La RTX 4070 Ti corre el Cyberpunk 2077 a más de 120 FPS con Ray Tracing en Ultra.',
    created_at: new Date().toISOString()
  }
];
