-- ==============================================================================
-- CONAMOR, — SUPABASE DATABASE SCHEMA & ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- 1. ENUMS & DOMAINS
DO $$ BEGIN
  CREATE TYPE public.celebration_type AS ENUM (
    'Boda', 'Baby Shower', 'Cumpleaños', 'Bautizo', 'Aniversario', 'Graduación', 'Networking', 'Evento Privado', 'Otro'
  );
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE public.gift_category AS ENUM (
    'Luna de Miel', 'Hogar', 'Experiencias', 'Nuestro Futuro', 'Aporte Libre', 'Electrodomésticos'
  );
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- 2. PROFILES TABLE (Linked directly to Supabase Auth)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  last_name TEXT DEFAULT '',
  email TEXT UNIQUE NOT NULL,
  phone TEXT DEFAULT '',
  nationality TEXT DEFAULT 'Mexicana',
  country TEXT DEFAULT 'México',
  state TEXT DEFAULT '',
  city TEXT DEFAULT '',
  address TEXT DEFAULT '',
  document_type TEXT DEFAULT 'ine',
  document_number TEXT DEFAULT '',
  document_validated BOOLEAN DEFAULT false,
  document_url TEXT,
  accepted_terms BOOLEAN DEFAULT false,
  accepted_privacy BOOLEAN DEFAULT false,
  consent_data_processing BOOLEAN DEFAULT false,

  -- Bank & Stripe Connect Information
  bank_holder_name TEXT DEFAULT '',
  bank_name TEXT DEFAULT '',
  bank_account_type TEXT DEFAULT 'debito',
  bank_account_number TEXT DEFAULT '',
  bank_clabe TEXT DEFAULT '',
  stripe_connected BOOLEAN DEFAULT false,
  stripe_account_id TEXT,
  stripe_payouts_enabled BOOLEAN DEFAULT false,

  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. EVENTS TABLE
CREATE TABLE IF NOT EXISTS public.events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  type TEXT DEFAULT 'Boda',
  host_names TEXT NOT NULL,
  co_hosts TEXT DEFAULT '',
  brand_title TEXT DEFAULT '',
  date TEXT NOT NULL,
  time TEXT NOT NULL,
  location_name TEXT NOT NULL,
  address TEXT DEFAULT '',
  city TEXT NOT NULL,
  cover_image TEXT NOT NULL,
  map_image TEXT,
  dress_code_image TEXT,
  dress_code_details JSONB DEFAULT '{"styleName": "Formal", "ladies": "Vestido largo", "gentlemen": "Traje oscuro"}'::jsonb,
  countdown_target_date TEXT,
  countdown_subtitle TEXT,
  closing_quote TEXT,
  story TEXT DEFAULT '',
  dress_code TEXT DEFAULT 'Formal',
  itinerary JSONB DEFAULT '[]'::jsonb,
  primary_color TEXT DEFAULT '#8B162B',
  typography TEXT DEFAULT 'Playfair Display',
  is_active BOOLEAN DEFAULT true,

  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. GIFTS TABLE
CREATE TABLE IF NOT EXISTS public.gifts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID REFERENCES public.events(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  category TEXT DEFAULT 'Experiencias',
  target_price NUMERIC(12, 2) DEFAULT 0 NOT NULL CHECK (target_price >= 0),
  current_amount NUMERIC(12, 2) DEFAULT 0 NOT NULL CHECK (current_amount >= 0),
  is_free_amount BOOLEAN DEFAULT false,
  image_url TEXT NOT NULL,

  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 5. RSVPS TABLE (Confirmación de Asistencia)
CREATE TABLE IF NOT EXISTS public.rsvps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID REFERENCES public.events(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT DEFAULT '',
  attending BOOLEAN DEFAULT true NOT NULL,
  guests_count INTEGER DEFAULT 1 NOT NULL CHECK (guests_count >= 1 AND guests_count <= 25),
  dietary_restrictions TEXT DEFAULT '',

  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 6. DEDICATORIAS TABLE (Mensajes y Aportaciones de Invitados)
CREATE TABLE IF NOT EXISTS public.dedicatorias (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID REFERENCES public.events(id) ON DELETE CASCADE NOT NULL,
  gift_id UUID REFERENCES public.gifts(id) ON DELETE SET NULL,
  author_name TEXT NOT NULL,
  message TEXT NOT NULL,
  amount NUMERIC(12, 2) DEFAULT 0 CHECK (amount >= 0),

  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ==============================================================================
-- INDEXES FOR PERFORMANCE (Including all Foreign Keys & RLS Predicates)
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_events_slug ON public.events(slug);
CREATE INDEX IF NOT EXISTS idx_events_user_id ON public.events(user_id);
CREATE INDEX IF NOT EXISTS idx_gifts_event_id ON public.gifts(event_id);
CREATE INDEX IF NOT EXISTS idx_rsvps_event_id ON public.rsvps(event_id);
CREATE INDEX IF NOT EXISTS idx_dedicatorias_event_id ON public.dedicatorias(event_id);
CREATE INDEX IF NOT EXISTS idx_dedicatorias_gift_id ON public.dedicatorias(gift_id);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES (Optimized with cached `(select auth.uid())`)
-- ==============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gifts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rsvps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dedicatorias ENABLE ROW LEVEL SECURITY;

-- PROFILES POLICIES
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = id);

CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = id)
  WITH CHECK ((select auth.uid()) = id);

-- EVENTS POLICIES
CREATE POLICY "Anyone can view active events or own events"
  ON public.events FOR SELECT
  USING (is_active = true OR (select auth.uid()) = user_id);

CREATE POLICY "Users can create own events"
  ON public.events FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

CREATE POLICY "Hosts can update own events"
  ON public.events FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

CREATE POLICY "Hosts can delete own events"
  ON public.events FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id);

-- GIFTS POLICIES
CREATE POLICY "Anyone can view gifts of active or own events"
  ON public.gifts FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.events
      WHERE public.events.id = public.gifts.event_id
        AND (public.events.is_active = true OR public.events.user_id = (select auth.uid()))
    )
  );

CREATE POLICY "Hosts can insert gifts for own events"
  ON public.gifts FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.events
      WHERE public.events.id = public.gifts.event_id
        AND public.events.user_id = (select auth.uid())
    )
  );

CREATE POLICY "Hosts can update gifts for own events"
  ON public.gifts FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.events
      WHERE public.events.id = public.gifts.event_id
        AND public.events.user_id = (select auth.uid())
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.events
      WHERE public.events.id = public.gifts.event_id
        AND public.events.user_id = (select auth.uid())
    )
  );

CREATE POLICY "Hosts can delete gifts for own events"
  ON public.gifts FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.events
      WHERE public.events.id = public.gifts.event_id
        AND public.events.user_id = (select auth.uid())
    )
  );

-- RSVPS POLICIES
CREATE POLICY "Guests can submit RSVP to active events"
  ON public.rsvps FOR INSERT
  WITH CHECK (
    char_length(trim(name)) > 0
    AND guests_count >= 1
    AND guests_count <= 25
    AND EXISTS (
      SELECT 1 FROM public.events
      WHERE public.events.id = public.rsvps.event_id
        AND public.events.is_active = true
    )
  );

CREATE POLICY "Hosts can view RSVPs for own events"
  ON public.rsvps FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.events
      WHERE public.events.id = public.rsvps.event_id
        AND public.events.user_id = (select auth.uid())
    )
  );

-- DEDICATORIAS POLICIES
CREATE POLICY "Guests can submit dedicatoria to active events"
  ON public.dedicatorias FOR INSERT
  WITH CHECK (
    (char_length(trim(message)) > 0 OR (gift_id IS NOT NULL AND amount > 0))
    AND COALESCE(amount, 0) >= 0
    AND EXISTS (
      SELECT 1 FROM public.events
      WHERE public.events.id = public.dedicatorias.event_id
        AND public.events.is_active = true
    )
  );

CREATE POLICY "Anyone can view dedicatorias of active or own events"
  ON public.dedicatorias FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.events
      WHERE public.events.id = public.dedicatorias.event_id
        AND (public.events.is_active = true OR public.events.user_id = (select auth.uid()))
    )
  );

-- ==============================================================================
-- ATOMIC GIFT CONTRIBUTION TRIGGER (Increments current_amount on dedicatoria insert)
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.handle_gift_contribution()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NEW.gift_id IS NOT NULL AND COALESCE(NEW.amount, 0) > 0 THEN
    UPDATE public.gifts
    SET current_amount = current_amount + NEW.amount
    WHERE id = NEW.gift_id
      AND event_id = NEW.event_id;
  END IF;
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.handle_gift_contribution() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER on_dedicatoria_gift_contribution
  AFTER INSERT ON public.dedicatorias
  FOR EACH ROW EXECUTE FUNCTION public.handle_gift_contribution();

-- ==============================================================================
-- AUTOMATIC PROFILE CREATION TRIGGER ON SIGNUP
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_full_name TEXT;
  v_first_name TEXT;
  v_last_name TEXT;
  v_email TEXT;
BEGIN
  v_email := COALESCE(
    NULLIF(NEW.email, ''),
    NULLIF(NEW.raw_user_meta_data->>'email', ''),
    NEW.id::text || '@oauth.conamor.mx'
  );
  v_full_name := trim(COALESCE(NEW.raw_user_meta_data->>'full_name', ''));
  v_first_name := COALESCE(
    NULLIF(trim(NEW.raw_user_meta_data->>'given_name'), ''),
    NULLIF(trim(NEW.raw_user_meta_data->>'name'), ''),
    NULLIF(split_part(v_full_name, ' ', 1), ''),
    split_part(v_email, '@', 1)
  );
  v_last_name := COALESCE(
    NULLIF(trim(NEW.raw_user_meta_data->>'family_name'), ''),
    NULLIF(trim(NEW.raw_user_meta_data->>'last_name'), ''),
    CASE
      WHEN position(' ' in v_full_name) > 0 THEN trim(substring(v_full_name from position(' ' in v_full_name) + 1))
      ELSE ''
    END
  );

  INSERT INTO public.profiles (
    id,
    name,
    last_name,
    email,
    phone,
    accepted_terms,
    accepted_privacy
  )
  VALUES (
    NEW.id,
    v_first_name,
    v_last_name,
    v_email,
    COALESCE(NEW.raw_user_meta_data->>'phone', ''),
    true,
    true
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ==============================================================================
-- AUTO-UPDATING UPDATED_AT TIMESTAMP TRIGGER
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at = TIMEZONE('utc'::text, NOW());
  RETURN NEW;
END;
$$;

CREATE TRIGGER set_events_updated_at
  BEFORE UPDATE ON public.events
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
