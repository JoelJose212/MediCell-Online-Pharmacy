
INSERT INTO storage.buckets (id, name, public)
VALUES ('Healthproduct_image', 'Healthproduct_image', true);

-- Allow public read access
CREATE POLICY "Public read access for health product images"
ON storage.objects FOR SELECT
USING (bucket_id = 'Healthproduct_image');

-- Allow authenticated users to upload
CREATE POLICY "Authenticated users can upload health product images"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'Healthproduct_image' AND auth.role() = 'authenticated');

-- Allow authenticated users to update their uploads
CREATE POLICY "Authenticated users can update health product images"
ON storage.objects FOR UPDATE
USING (bucket_id = 'Healthproduct_image' AND auth.role() = 'authenticated');

-- Allow authenticated users to delete their uploads
CREATE POLICY "Authenticated users can delete health product images"
ON storage.objects FOR DELETE
USING (bucket_id = 'Healthproduct_image' AND auth.role() = 'authenticated');
