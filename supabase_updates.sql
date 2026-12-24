-- Run in Supabase Dashboard -> SQL Editor to enable live DB storage for:
-- 1) Admin Blog CRUD (/admin)
-- 2) User "Submit New Car" (/account)

CREATE TABLE IF NOT EXISTS public.blogs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT DEFAULT 'Buyer Guide',
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  excerpt TEXT,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read published blogs"
  ON public.blogs FOR SELECT
  USING (status = 'published' OR auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage blogs"
  ON public.blogs FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.car_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  user_email TEXT,
  make TEXT NOT NULL,
  model TEXT NOT NULL,
  trim TEXT,
  year INT,
  mileage TEXT,
  fuel TEXT,
  transmission TEXT,
  price TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

ALTER TABLE public.car_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert own car submissions"
  ON public.car_submissions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own car submissions"
  ON public.car_submissions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Also create a public Storage bucket named `car-images` in Supabase Dashboard -> Storage.
