-- Create storage bucket for medicine images
INSERT INTO storage.buckets (id, name, public)
VALUES ('medicine-images', 'medicine-images', true);

-- Allow anyone to view medicine images
CREATE POLICY "Anyone can view medicine images"
ON storage.objects FOR SELECT
USING (bucket_id = 'medicine-images');

-- Allow authenticated users to upload medicine images
CREATE POLICY "Authenticated users can upload medicine images"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'medicine-images' AND auth.role() = 'authenticated');

-- Allow authenticated users to update their uploads
CREATE POLICY "Authenticated users can update medicine images"
ON storage.objects FOR UPDATE
USING (bucket_id = 'medicine-images' AND auth.role() = 'authenticated');

-- Allow authenticated users to delete medicine images
CREATE POLICY "Authenticated users can delete medicine images"
ON storage.objects FOR DELETE
USING (bucket_id = 'medicine-images' AND auth.role() = 'authenticated');