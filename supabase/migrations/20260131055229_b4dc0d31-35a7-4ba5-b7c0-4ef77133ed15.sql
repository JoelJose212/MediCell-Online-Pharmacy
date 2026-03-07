-- 1. Create an Enum for Roles
CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');

-- 2. Set Up the user_roles Table
CREATE TABLE public.user_roles (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    role app_role NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE (user_id, role)
);

-- 3. Enable Row-Level Security on user_roles
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- 4. Create RLS policies for user_roles table
CREATE POLICY "Users can view their own roles"
ON public.user_roles
FOR SELECT
TO authenticated
USING (user_id = auth.uid());

-- 5. Create a Security Definer Function to check roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- 6. Drop existing overly permissive policies on medicines table
DROP POLICY IF EXISTS "Authenticated users can delete medicines" ON public.medicines;
DROP POLICY IF EXISTS "Authenticated users can insert medicines" ON public.medicines;
DROP POLICY IF EXISTS "Authenticated users can update medicines" ON public.medicines;

-- 7. Create new role-based policies for medicines table
-- Admins can insert new medicines
CREATE POLICY "Admins can insert medicines"
ON public.medicines
FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Admins can update medicines
CREATE POLICY "Admins can update medicines"
ON public.medicines
FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Admins can delete medicines
CREATE POLICY "Admins can delete medicines"
ON public.medicines
FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));