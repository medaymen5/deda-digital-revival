CREATE TABLE public.newsletter_signups (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), email text NOT NULL UNIQUE, consent boolean NOT NULL DEFAULT true, created_at timestamptz NOT NULL DEFAULT now());
GRANT ALL ON public.newsletter_signups TO service_role;
ALTER TABLE public.newsletter_signups ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.newsletter_rate_limits (key text PRIMARY KEY, attempts integer NOT NULL DEFAULT 1, window_start timestamptz NOT NULL DEFAULT now());
GRANT ALL ON public.newsletter_rate_limits TO service_role;
ALTER TABLE public.newsletter_rate_limits ENABLE ROW LEVEL SECURITY;
CREATE FUNCTION public.claim_newsletter_request(request_key text) RETURNS boolean LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
DECLARE n integer;
BEGIN
INSERT INTO public.newsletter_rate_limits(key) VALUES(request_key) ON CONFLICT(key) DO UPDATE SET attempts = CASE WHEN newsletter_rate_limits.window_start < now() - interval '1 hour' THEN 1 ELSE newsletter_rate_limits.attempts + 1 END, window_start = CASE WHEN newsletter_rate_limits.window_start < now() - interval '1 hour' THEN now() ELSE newsletter_rate_limits.window_start END RETURNING attempts INTO n;
RETURN n <= 5;
END; $$;
REVOKE EXECUTE ON FUNCTION public.claim_newsletter_request(text) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.claim_newsletter_request(text) TO service_role;