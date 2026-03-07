-- Drop the overly permissive policy and create a more specific one
DROP POLICY IF EXISTS "Anyone can insert recently viewed" ON public.recently_viewed;

-- Create a more specific policy that still allows inserts but validates data
CREATE POLICY "Users can insert their own recently viewed"
  ON public.recently_viewed FOR INSERT
  WITH CHECK (
    (user_id IS NOT NULL AND auth.uid() = user_id) OR
    (user_id IS NULL AND session_id IS NOT NULL)
  );