-- SQL Schema for DigitalArmory Database on Supabase

-- 1. Create Profiles Table (Stores registered users & JWT credentials)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT, -- sin uso: las contraseñas las guarda Supabase Auth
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
  active BOOLEAN NOT NULL DEFAULT true, -- false: oculto en la tienda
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
-- profiles no tiene reglas: solo el servidor, con la clave secreta, puede leerla o escribirla

-- 6. Cuenta del cliente: direcciones, favoritos y pedidos
CREATE TABLE IF NOT EXISTS public.addresses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  street TEXT NOT NULL,
  details TEXT NOT NULL DEFAULT '',
  comuna TEXT NOT NULL,
  region TEXT NOT NULL,
  is_default BOOLEAN NOT NULL DEFAULT false,
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS addresses_user_idx ON public.addresses (user_id);

CREATE TABLE IF NOT EXISTS public.favorites (
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, product_id)
);
CREATE INDEX IF NOT EXISTS favorites_product_idx ON public.favorites (product_id);

CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  number BIGINT GENERATED ALWAYS AS IDENTITY (START WITH 1001) UNIQUE,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'pendiente'
    CHECK (status IN ('pendiente', 'pagado', 'preparando', 'enviado', 'entregado', 'cancelado')),
  payment_method TEXT NOT NULL CHECK (payment_method IN ('transferencia', 'webpay', 'mercadopago')),
  subtotal NUMERIC NOT NULL,
  discount NUMERIC NOT NULL DEFAULT 0,
  shipping NUMERIC NOT NULL DEFAULT 0,
  total NUMERIC NOT NULL,
  address JSONB NOT NULL,  -- copia de la direccion al momento de comprar
  customer JSONB NOT NULL, -- nombre, correo y telefono al momento de comprar
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS orders_user_idx ON public.orders (user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS public.order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  image_url TEXT NOT NULL,
  unit_price NUMERIC NOT NULL,
  quantity INT NOT NULL CHECK (quantity > 0)
);
CREATE INDEX IF NOT EXISTS order_items_order_idx ON public.order_items (order_id);
CREATE INDEX IF NOT EXISTS order_items_product_idx ON public.order_items (product_id);

-- Sin reglas de acceso: solo el servidor, con la clave secreta, usa estas tablas
ALTER TABLE public.addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- Crea el pedido y descuenta stock en una sola operacion. El precio sale de la base, no del navegador
CREATE OR REPLACE FUNCTION public.crear_pedido(
  p_user UUID, p_items JSONB, p_payment TEXT, p_address JSONB, p_customer JSONB,
  p_discount_rate NUMERIC, p_shipping NUMERIC, p_expected_total NUMERIC
) RETURNS public.orders LANGUAGE plpgsql SET search_path = '' AS $$
DECLARE
  v_order public.orders;
  v_subtotal NUMERIC;
  v_discount NUMERIC;
  v_problema TEXT;
BEGIN
  IF jsonb_array_length(p_items) = 0 THEN
    RAISE EXCEPTION 'Tu carrito está vacío.';
  END IF;

  PERFORM 1 FROM public.products p
    WHERE p.id IN (SELECT i.id FROM jsonb_to_recordset(p_items) AS i(id UUID, quantity INT))
    ORDER BY p.id FOR UPDATE;

  SELECT coalesce(p.title, 'un producto') INTO v_problema
    FROM jsonb_to_recordset(p_items) AS i(id UUID, quantity INT)
    LEFT JOIN public.products p ON p.id = i.id
    WHERE p.id IS NULL OR NOT p.active OR coalesce(p.stock, 0) < i.quantity
    LIMIT 1;
  IF v_problema IS NOT NULL THEN
    RAISE EXCEPTION 'No hay stock suficiente de %.', v_problema;
  END IF;

  SELECT sum(i.quantity * CASE WHEN p_payment = 'transferencia' THEN p.price_cash ELSE p.price_regular END),
         round(sum(i.quantity * p.price_cash) * p_discount_rate)
    INTO v_subtotal, v_discount
    FROM jsonb_to_recordset(p_items) AS i(id UUID, quantity INT)
    JOIN public.products p ON p.id = i.id;

  IF v_subtotal - v_discount + p_shipping <> p_expected_total THEN
    RAISE EXCEPTION 'Algunos precios cambiaron. Revisa el total antes de confirmar.';
  END IF;

  INSERT INTO public.orders (user_id, payment_method, subtotal, discount, shipping, total, address, customer)
    VALUES (p_user, p_payment, v_subtotal, v_discount, p_shipping, p_expected_total, p_address, p_customer)
    RETURNING * INTO v_order;

  INSERT INTO public.order_items (order_id, product_id, title, image_url, unit_price, quantity)
    SELECT v_order.id, p.id, p.title, p.image_url,
           CASE WHEN p_payment = 'transferencia' THEN p.price_cash ELSE p.price_regular END, i.quantity
    FROM jsonb_to_recordset(p_items) AS i(id UUID, quantity INT)
    JOIN public.products p ON p.id = i.id;

  UPDATE public.products p SET stock = p.stock - i.quantity
    FROM jsonb_to_recordset(p_items) AS i(id UUID, quantity INT)
    WHERE p.id = i.id;

  RETURN v_order;
END $$;

-- Cambia el estado. Con p_user, el cliente solo puede cancelar un pedido suyo aun sin pagar
CREATE OR REPLACE FUNCTION public.cambiar_estado_pedido(p_order UUID, p_status TEXT, p_user UUID DEFAULT NULL)
RETURNS public.orders LANGUAGE plpgsql SET search_path = '' AS $$
DECLARE
  v_order public.orders;
BEGIN
  SELECT * INTO v_order FROM public.orders WHERE id = p_order FOR UPDATE;
  IF v_order.id IS NULL OR (p_user IS NOT NULL AND v_order.user_id IS DISTINCT FROM p_user) THEN
    RAISE EXCEPTION 'No encontramos ese pedido.';
  END IF;
  IF p_user IS NOT NULL AND (p_status <> 'cancelado' OR v_order.status <> 'pendiente') THEN
    RAISE EXCEPTION 'Este pedido ya no se puede cancelar.';
  END IF;
  IF v_order.status = p_status THEN
    RETURN v_order;
  END IF;
  IF v_order.status = 'cancelado' THEN
    RAISE EXCEPTION 'Un pedido cancelado no se puede reabrir.';
  END IF;

  IF p_status = 'cancelado' THEN
    UPDATE public.products p SET stock = coalesce(p.stock, 0) + i.quantity
      FROM public.order_items i WHERE i.order_id = p_order AND p.id = i.product_id;
  END IF;

  UPDATE public.orders SET status = p_status, updated_at = now() WHERE id = p_order RETURNING * INTO v_order;
  RETURN v_order;
END $$;

-- Registra un pago aprobado en Mercado Pago. Repetirlo no cambia nada (los avisos pueden llegar varias veces).
-- Si el pedido ya estaba cancelado, queda el numero de pago para devolver el dinero
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS payment_id TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS payment_url TEXT;

CREATE OR REPLACE FUNCTION public.confirmar_pago(p_order UUID, p_payment_id TEXT, p_amount NUMERIC)
RETURNS public.orders LANGUAGE plpgsql SET search_path = '' AS $$
DECLARE
  v_order public.orders;
BEGIN
  SELECT * INTO v_order FROM public.orders WHERE id = p_order FOR UPDATE;
  IF v_order.id IS NULL OR v_order.payment_method <> 'mercadopago' OR v_order.total <> p_amount THEN
    RAISE EXCEPTION 'El pago no corresponde a este pedido.';
  END IF;

  UPDATE public.orders
    SET payment_id = coalesce(payment_id, p_payment_id),
        status = CASE WHEN status = 'pendiente' THEN 'pagado' ELSE status END,
        updated_at = CASE WHEN payment_id IS NULL OR status = 'pendiente' THEN now() ELSE updated_at END
    WHERE id = p_order RETURNING * INTO v_order;
  RETURN v_order;
END $$;

REVOKE EXECUTE ON FUNCTION public.confirmar_pago FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.confirmar_pago TO service_role;
REVOKE EXECUTE ON FUNCTION public.crear_pedido FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.cambiar_estado_pedido FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.crear_pedido TO service_role;
GRANT EXECUTE ON FUNCTION public.cambiar_estado_pedido TO service_role;

-- Fotos de perfil: lectura publica, solo el servidor las sube
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('avatars', 'avatars', true, 1048576, ARRAY['image/jpeg'])
ON CONFLICT (id) DO NOTHING;

-- Insert Sample Products into DigitalArmory database
INSERT INTO public.products (title, category, price_regular, price_cash, image_url, description, specs, is_deal, stock) VALUES
('Mando para Playstation 5', 'mandos', 59990, 49000, 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=800&q=80', 'Mando de playstation 5 original inalámbrico DualSense en color blanco.', '{"Peso": "50 kg", "Dimensiones": "50 kg", "Conectividad": "Bluetooth / USB-C"}', true, 25),
('Ratón Gamer Wireless RGB', 'ratones', 45990, 37990, 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80', 'Sensor óptico de alta precisión 26K DPI con iluminación RGB personalizable.', '{"DPI": "26000", "Peso": "63g", "Batería": "80 horas"}', true, 15),
('Teclado Mecánico Switch Blue RGB', 'teclados', 69990, 54990, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80', 'Teclado mecánico completo con switches táctiles y chasis de aluminio pulido.', '{"Switch": "Blue Táctil", "Retroiluminación": "RGB Per-Key", "Conexión": "Cable Trenzado USB"}', false, 30),
('Audífonos Gamer Surround 7.1', 'audifonos', 52990, 42990, 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80', 'Audio espacial 7.1 con almohadillas memory foam y micrófono con cancelación de ruido.', '{"Drivers": "50mm Neodimio", "Impedancia": "32 Ohm", "Cable": "2.2m"}', false, 20),
('Monitor Gamer 144Hz 1ms IPS', 'monitores', 189900, 159900, 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80', 'Pantalla IPS Full HD de 24 pulgadas con tasa de refresco 144Hz y tiempo de respuesta de 1ms.', '{"Resolución": "1920x1080", "Refresco": "144Hz", "Panel": "IPS G-Sync Compatible"}', false, 12),
('Notebook Gamer RTX 4060 i7 16GB', 'notebooks', 999990, 899990, 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80', 'Potente notebook gamer equipado con procesador Intel i7 de 13a gen y gráfica NVIDIA RTX 4060.', '{"CPU": "Core i7-13700H", "RAM": "16GB DDR5", "GPU": "NVIDIA RTX 4060 8GB", "SSD": "1TB NVMe"}', false, 8);
