-- Fix the update_medicines_updated_at function to have a fixed search_path
CREATE OR REPLACE FUNCTION public.update_medicines_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $function$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$function$;