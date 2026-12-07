CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.visitor_checkins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_name TEXT NOT NULL CHECK (char_length(btrim(visitor_name)) BETWEEN 2 AND 60),
  language TEXT NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'uz', 'ru')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.visitor_checkins TO anon, authenticated;
GRANT SELECT ON public.visitor_checkins TO authenticated;
GRANT ALL ON public.visitor_checkins TO service_role;
ALTER TABLE public.visitor_checkins ENABLE ROW LEVEL SECURITY;

CREATE INDEX visitor_checkins_created_at_idx ON public.visitor_checkins (created_at DESC);

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

CREATE POLICY "Users can read their own roles"
ON public.user_roles FOR SELECT TO authenticated
USING (user_id = (select auth.uid()));

CREATE POLICY "Visitors can leave their name"
ON public.visitor_checkins FOR INSERT TO anon, authenticated
WITH CHECK (char_length(btrim(visitor_name)) BETWEEN 2 AND 60 AND language IN ('en', 'uz', 'ru'));

CREATE POLICY "Owner can read visitor checkins"
ON public.visitor_checkins FOR SELECT TO authenticated
USING ((select public.has_role((select auth.uid()), 'admin')));

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_policies
    WHERE roles && ARRAY['public', 'anon']::name[]
      AND concat(qual, ' ', with_check) ~ '(^|[^A-Za-z0-9_.]|public\.)has_role\('
  ) THEN
    RAISE EXCEPTION 'a policy that calls has_role still applies to anon';
  END IF;
END $$;
REVOKE EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.assign_portfolio_owner_role()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF lower(coalesce(NEW.email, '')) = 'boburakhone@gmail.com' THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'admin')
    ON CONFLICT DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.assign_portfolio_owner_role() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER assign_portfolio_owner_role_on_signup
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.assign_portfolio_owner_role();

INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users
WHERE lower(email) = 'boburakhone@gmail.com'
ON CONFLICT DO NOTHING;