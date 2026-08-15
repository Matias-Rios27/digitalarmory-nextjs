-- SQL Schema for DigitalArmory Database on Supabase

-- 1. Create Profiles Table (Stores registered users & JWT credentials)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT DEFAULT 'customer',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Products Table
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  price_regular NUMERIC NOT NULL,
  price_cash NUMERIC NOT NULL,
  image_url TEXT NOT NULL,
  description TEXT,
  specs JSONB,
  is_deal BOOLEAN DEFAULT false,
  stock INT DEFAULT 10,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create Product Reviews Table
CREATE TABLE IF NOT EXISTS public.reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
  user_name TEXT NOT NULL,
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- 5. Set up public access policies for reading products and reviews
CREATE POLICY "Allow public read access to products" ON public.products FOR SELECT USING (true);
CREATE POLICY "Allow public read access to reviews" ON public.reviews FOR SELECT USING (true);
CREATE POLICY "Allow service role full access on profiles" ON public.profiles USING (true);

-- Insert Sample Products into DigitalArmory database
INSERT INTO public.products (title, category, price_regular, price_cash, image_url, description, specs, is_deal, stock) VALUES
('Mando para Playstation 5', 'mandos', 59990, 49000, 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=800&q=80', 'Mando de playstation 5 original inalámbrico DualSense en color blanco.', '{"Peso": "50 kg", "Dimensiones": "50 kg", "Conectividad": "Bluetooth / USB-C"}', true, 25),
('Ratón Gamer Wireless RGB', 'ratones', 45990, 37990, 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80', 'Sensor óptico de alta precisión 26K DPI con iluminación RGB personalizable.', '{"DPI": "26000", "Peso": "63g", "Batería": "80 horas"}', true, 15),
('Teclado Mecánico Switch Blue RGB', 'teclados', 69990, 54990, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80', 'Teclado mecánico completo con switches táctiles y chasis de aluminio pulido.', '{"Switch": "Blue Táctil", "Retroiluminación": "RGB Per-Key", "Conexión": "Cable Trenzado USB"}', false, 30),
('Audífonos Gamer Surround 7.1', 'audifonos', 52990, 42990, 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80', 'Audio espacial 7.1 con almohadillas memory foam y micrófono con cancelación de ruido.', '{"Drivers": "50mm Neodimio", "Impedancia": "32 Ohm", "Cable": "2.2m"}', false, 20),
('Monitor Gamer 144Hz 1ms IPS', 'monitores', 189900, 159900, 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80', 'Pantalla IPS Full HD de 24 pulgadas con tasa de refresco 144Hz y tiempo de respuesta de 1ms.', '{"Resolución": "1920x1080", "Refresco": "144Hz", "Panel": "IPS G-Sync Compatible"}', false, 12),
('Notebook Gamer RTX 4060 i7 16GB', 'notebooks', 999990, 899990, 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80', 'Potente notebook gamer equipado con procesador Intel i7 de 13a gen y gráfica NVIDIA RTX 4060.', '{"CPU": "Core i7-13700H", "RAM": "16GB DDR5", "GPU": "NVIDIA RTX 4060 8GB", "SSD": "1TB NVMe"}', false, 8);
