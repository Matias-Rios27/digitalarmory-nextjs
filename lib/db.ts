import { supabase, supabaseAdmin, isSupabaseConfigured } from './supabase';
import { hashPassword, comparePassword } from './auth-utils';
import bcrypt from 'bcryptjs';

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'cliente';
  createdAt: string;
}

export interface Product {
  id: string;
  title: string;
  category: string;
  price_regular: number;
  price_cash: number;
  image_url: string;
  description: string;
  specs: Record<string, string>;
  is_deal: boolean;
  stock: number;
}

export interface Review {
  id: string;
  product_id: string;
  user_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface CarouselSlide {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  gradient: string;
  badge: string;
}

let initialCarouselSlides: CarouselSlide[] = [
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

let initialProducts: Product[] = [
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

let initialReviews: Review[] = [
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

let mockUsers: Array<{
  id: string;
  email: string;
  password_hash: string;
  name: string;
  role: 'admin' | 'cliente';
  created_at: string;
}> = [
  {
    id: 'user_admin',
    email: 'admin@digitalarmory.cl',
    password_hash: bcrypt.hashSync('123456', 10),
    name: 'Administrador Principal',
    role: 'admin',
    created_at: new Date().toISOString()
  }
];

// USER MANAGEMENT FUNCTIONS
export async function createUser(email: string, passwordPlain: string, name: string, role: 'admin' | 'cliente' = 'cliente'): Promise<UserProfile> {
  const password_hash = await hashPassword(passwordPlain);

  if (isSupabaseConfigured() && supabase) {
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: email.toLowerCase(),
      password: passwordPlain,
      options: {
        data: { name, role }
      }
    });

    if (!authError && authData.user) {
      if (supabaseAdmin) {
        try {
          await supabaseAdmin.from('profiles').insert([
            {
              id: authData.user.id,
              email: email.toLowerCase(),
              password_hash,
              name,
              role
            }
          ]);
        } catch {}
      }

      return {
        id: authData.user.id,
        email: authData.user.email || email,
        name: authData.user.user_metadata?.name || name,
        role,
        createdAt: authData.user.created_at
      };
    } else if (authError) {
      throw new Error(`[Supabase Error] ${authError.message}`);
    }
  }

  const existing = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    throw new Error('El correo electrónico ya se encuentra registrado');
  }

  const newUser = {
    id: 'user_' + Date.now(),
    email: email.toLowerCase(),
    password_hash,
    name,
    role,
    created_at: new Date().toISOString()
  };

  mockUsers.push(newUser);

  return {
    id: newUser.id,
    email: newUser.email,
    name: newUser.name,
    role: newUser.role,
    createdAt: newUser.created_at
  };
}

export async function verifyUserCredentials(email: string, passwordPlain: string): Promise<{ user: UserProfile | null; error?: string }> {
  if (isSupabaseConfigured() && supabase) {
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email: email.toLowerCase(),
      password: passwordPlain
    });

    if (!authError && authData.user) {
      const userRole = (authData.user.user_metadata?.role as 'admin' | 'cliente') || 'cliente';
      return {
        user: {
          id: authData.user.id,
          email: authData.user.email || email,
          name: authData.user.user_metadata?.name || authData.user.email?.split('@')[0] || 'Usuario',
          role: userRole,
          createdAt: authData.user.created_at
        }
      };
    } else if (authError) {
      return { user: null, error: `[Supabase Auth] ${authError.message}` };
    }
  }

  const user = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    return { user: null, error: 'Usuario no encontrado. Crea una cuenta primero.' };
  }

  const isPasswordValid = await comparePassword(passwordPlain, user.password_hash);
  if (!isPasswordValid) {
    return { user: null, error: 'Contraseña incorrecta.' };
  }

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      createdAt: user.created_at
    }
  };
}

export async function getUserById(id: string): Promise<UserProfile | null> {
  if (isSupabaseConfigured() && supabaseAdmin) {
    try {
      const { data: user } = await supabaseAdmin
        .from('profiles')
        .select('*')
        .eq('id', id)
        .single();

      if (user) {
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role as 'admin' | 'cliente',
          createdAt: user.created_at
        };
      }
    } catch {}
  }

  const user = mockUsers.find(u => u.id === id);
  if (!user) return null;

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    createdAt: user.created_at
  };
}

// ADMIN USER CRUD FUNCTIONS
export async function getAllUsers(): Promise<UserProfile[]> {
  if (isSupabaseConfigured() && supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin.from('profiles').select('*');
      if (!error && data && data.length > 0) {
        return data.map(u => ({
          id: u.id,
          email: u.email,
          name: u.name,
          role: (u.role as 'admin' | 'cliente') || 'cliente',
          createdAt: u.created_at
        }));
      }
    } catch {}
  }

  return mockUsers.map(u => ({
    id: u.id,
    email: u.email,
    name: u.name,
    role: u.role,
    createdAt: u.created_at
  }));
}

export async function updateUserRole(id: string, newRole: 'admin' | 'cliente'): Promise<boolean> {
  if (isSupabaseConfigured() && supabaseAdmin) {
    try {
      await supabaseAdmin.from('profiles').update({ role: newRole }).eq('id', id);
    } catch {}
  }

  const idx = mockUsers.findIndex(u => u.id === id);
  if (idx > -1) {
    mockUsers[idx].role = newRole;
    return true;
  }
  return true;
}

export async function deleteUser(id: string): Promise<boolean> {
  if (isSupabaseConfigured() && supabaseAdmin) {
    try {
      await supabaseAdmin.from('profiles').delete().eq('id', id);
    } catch {}
  }

  mockUsers = mockUsers.filter(u => u.id !== id);
  return true;
}

// ADMIN PRODUCT CRUD FUNCTIONS
export async function createProduct(productData: Omit<Product, 'id'>): Promise<Product> {
  const newProduct: Product = {
    id: 'p_' + Date.now(),
    ...productData
  };

  if (isSupabaseConfigured() && supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from('products')
        .insert([productData])
        .select()
        .single();

      if (!error && data) {
        return data as Product;
      }
    } catch {}
  }

  initialProducts.unshift(newProduct);
  return newProduct;
}

export async function updateProduct(id: string, productData: Partial<Product>): Promise<Product | null> {
  if (isSupabaseConfigured() && supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from('products')
        .update(productData)
        .eq('id', id)
        .select()
        .single();

      if (!error && data) {
        return data as Product;
      }
    } catch {}
  }

  const idx = initialProducts.findIndex(p => p.id === id);
  if (idx > -1) {
    initialProducts[idx] = { ...initialProducts[idx], ...productData };
    return initialProducts[idx];
  }

  return null;
}

export async function deleteProduct(id: string): Promise<boolean> {
  if (isSupabaseConfigured() && supabaseAdmin) {
    try {
      await supabaseAdmin.from('products').delete().eq('id', id);
    } catch {}
  }

  initialProducts = initialProducts.filter(p => p.id !== id);
  return true;
}

// PRODUCT FUNCTIONS WITH ADVANCED FILTERS
export async function getProducts(
  category?: string,
  search?: string,
  minPrice?: number,
  maxPrice?: number,
  sortBy?: string
): Promise<Product[]> {
  if (isSupabaseConfigured() && supabaseAdmin) {
    try {
      let query = supabaseAdmin.from('products').select('*');

      if (category && category !== 'todos') {
        query = query.eq('category', category);
      }

      if (search) {
        query = query.ilike('title', `%${search}%`);
      }

      if (minPrice !== undefined) {
        query = query.gte('price_cash', minPrice);
      }

      if (maxPrice !== undefined) {
        query = query.lte('price_cash', maxPrice);
      }

      if (sortBy === 'price_asc') {
        query = query.order('price_cash', { ascending: true });
      } else if (sortBy === 'price_desc') {
        query = query.order('price_cash', { ascending: false });
      } else if (sortBy === 'name') {
        query = query.order('title', { ascending: true });
      }

      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        return data as Product[];
      }
    } catch {}
  }

  let filtered = [...initialProducts];

  if (category && category !== 'todos') {
    filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    const s = search.toLowerCase();
    filtered = filtered.filter(p => p.title.toLowerCase().includes(s) || p.description.toLowerCase().includes(s));
  }

  if (minPrice !== undefined && !isNaN(minPrice)) {
    filtered = filtered.filter(p => p.price_cash >= minPrice);
  }

  if (maxPrice !== undefined && !isNaN(maxPrice)) {
    filtered = filtered.filter(p => p.price_cash <= maxPrice);
  }

  if (sortBy === 'price_asc') {
    filtered.sort((a, b) => a.price_cash - b.price_cash);
  } else if (sortBy === 'price_desc') {
    filtered.sort((a, b) => b.price_cash - a.price_cash);
  } else if (sortBy === 'name') {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  }

  return filtered;
}

export async function getProductReviews(productId: string): Promise<Review[]> {
  if (isSupabaseConfigured() && supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from('reviews')
        .select('*')
        .eq('product_id', productId);

      if (!error && data) {
        return data as Review[];
      }
    } catch {}
  }

  return initialReviews.filter(r => r.product_id === productId);
}

export async function deleteReview(id: string): Promise<boolean> {
  if (isSupabaseConfigured() && supabaseAdmin) {
    try {
      await supabaseAdmin.from('reviews').delete().eq('id', id);
    } catch {}
  }
  initialReviews = initialReviews.filter(r => r.id !== id);
  return true;
}

export async function getCarouselSlides(): Promise<CarouselSlide[]> {
  return initialCarouselSlides;
}

export async function saveCarouselSlide(slideData: Partial<CarouselSlide>): Promise<CarouselSlide> {
  if (slideData.id) {
    const idx = initialCarouselSlides.findIndex(s => s.id === slideData.id);
    if (idx > -1) {
      initialCarouselSlides[idx] = { ...initialCarouselSlides[idx], ...slideData };
      return initialCarouselSlides[idx];
    }
  }
  const newSlide: CarouselSlide = {
    id: 's_' + Date.now(),
    tag: slideData.tag || 'OFERTA DESTACADA',
    title: slideData.title || 'NUEVA PROMO',
    subtitle: slideData.subtitle || 'Descripción de la promoción...',
    image: slideData.image || 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=80',
    ctaText: slideData.ctaText || 'Ver Más',
    ctaLink: slideData.ctaLink || '/buscar',
    gradient: slideData.gradient || 'from-purple-950 via-fuchsia-900 to-indigo-950',
    badge: slideData.badge || 'Nuevo'
  };
  initialCarouselSlides.push(newSlide);
  return newSlide;
}

export async function deleteCarouselSlide(id: string): Promise<boolean> {
  initialCarouselSlides = initialCarouselSlides.filter(s => s.id !== id);
  return true;
}
