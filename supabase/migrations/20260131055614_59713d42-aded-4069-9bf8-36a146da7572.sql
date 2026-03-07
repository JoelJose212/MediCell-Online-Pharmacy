-- =====================================================
-- FIX 1: Add RLS policies for user_roles table to prevent privilege escalation
-- =====================================================

-- Only admins can insert new roles (with exception for first user via trigger)
CREATE POLICY "Only admins can assign roles"
ON public.user_roles
FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Only admins can update roles
CREATE POLICY "Only admins can update roles"
ON public.user_roles
FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Only admins can delete roles
CREATE POLICY "Only admins can delete roles"
ON public.user_roles
FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- =====================================================
-- FIX 2: Improve has_role function with input validation
-- =====================================================

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Validate input
  IF _user_id IS NULL OR _role IS NULL THEN
    RETURN false;
  END IF;
  
  RETURN EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  );
END;
$$;

-- =====================================================
-- FIX 3: Fix storage bucket policies - restrict to admins only
-- =====================================================

-- Drop existing overly permissive policies
DROP POLICY IF EXISTS "Authenticated users can upload medicine images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update medicine images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete medicine images" ON storage.objects;

-- Only admins can upload medicine images
CREATE POLICY "Admins can upload medicine images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'medicine-images' 
  AND public.has_role(auth.uid(), 'admin')
);

-- Only admins can update medicine images
CREATE POLICY "Admins can update medicine images"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'medicine-images' 
  AND public.has_role(auth.uid(), 'admin')
);

-- Only admins can delete medicine images
CREATE POLICY "Admins can delete medicine images"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'medicine-images' 
  AND public.has_role(auth.uid(), 'admin')
);

-- =====================================================
-- FIX 4: Create trigger to auto-assign first user as admin
-- =====================================================

-- Create function to handle new user registration
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Check if this is the first user (no existing roles)
  IF NOT EXISTS (SELECT 1 FROM public.user_roles LIMIT 1) THEN
    -- First user becomes admin
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'admin');
  ELSE
    -- Subsequent users get default 'user' role
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'user');
  END IF;
  RETURN NEW;
END;
$$;

-- Create trigger on auth.users for new user registration
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();