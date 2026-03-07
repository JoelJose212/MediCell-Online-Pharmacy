-- Create medicines table
CREATE TABLE public.medicines (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  original_price DECIMAL(10,2),
  rating DECIMAL(2,1) NOT NULL DEFAULT 4.0,
  reviews INTEGER NOT NULL DEFAULT 0,
  image TEXT NOT NULL DEFAULT '💊',
  in_stock BOOLEAN NOT NULL DEFAULT true,
  prescription BOOLEAN NOT NULL DEFAULT false,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.medicines ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access (medicines should be viewable by everyone)
CREATE POLICY "Anyone can view medicines" 
ON public.medicines 
FOR SELECT 
USING (true);

-- Create policy for authenticated users to insert (admin functionality later)
CREATE POLICY "Authenticated users can insert medicines" 
ON public.medicines 
FOR INSERT 
TO authenticated
WITH CHECK (true);

-- Create policy for authenticated users to update
CREATE POLICY "Authenticated users can update medicines" 
ON public.medicines 
FOR UPDATE 
TO authenticated
USING (true);

-- Create policy for authenticated users to delete
CREATE POLICY "Authenticated users can delete medicines" 
ON public.medicines 
FOR DELETE 
TO authenticated
USING (true);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION public.update_medicines_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_medicines_updated_at
BEFORE UPDATE ON public.medicines
FOR EACH ROW
EXECUTE FUNCTION public.update_medicines_updated_at();

-- Insert initial medicine data
INSERT INTO public.medicines (name, category, price, original_price, rating, reviews, image, in_stock, prescription) VALUES
('Paracetamol 500mg', 'Pain Relief', 45, 60, 4.8, 234, '💊', true, false),
('Vitamin D3 1000IU', 'Vitamins', 299, NULL, 4.9, 567, '🌟', true, false),
('Amoxicillin 250mg', 'Antibiotics', 185, NULL, 4.7, 189, '💉', true, true),
('Cetirizine 10mg', 'Allergy', 65, 80, 4.6, 312, '🤧', true, false),
('Omeprazole 20mg', 'Digestive', 120, NULL, 4.5, 445, '💚', false, true),
('Multivitamin Complex', 'Vitamins', 450, 550, 4.8, 678, '🌈', true, false),
('Ibuprofen 400mg', 'Pain Relief', 55, NULL, 4.7, 289, '💊', true, false),
('Calcium + Vitamin D', 'Supplements', 320, NULL, 4.6, 156, '🦴', true, false),
('Cough Syrup 100ml', 'Cold & Flu', 95, 120, 4.4, 423, '🍯', true, false),
('Blood Pressure Monitor', 'Devices', 1299, NULL, 4.9, 89, '❤️', true, false),
('Insulin Pen', 'Diabetes', 850, NULL, 4.8, 167, '💉', true, true),
('Antiseptic Cream 30g', 'First Aid', 75, NULL, 4.5, 234, '🩹', true, false),
('Aspirin 300mg', 'Pain Relief', 35, 45, 4.6, 512, '💊', true, false),
('Vitamin C 1000mg', 'Vitamins', 199, 250, 4.8, 891, '🍊', true, false),
('Metformin 500mg', 'Diabetes', 95, NULL, 4.7, 356, '💉', true, true),
('Loratadine 10mg', 'Allergy', 75, NULL, 4.5, 267, '🤧', true, false),
('Omega-3 Fish Oil', 'Supplements', 550, 650, 4.7, 445, '🐟', true, false),
('Thermometer Digital', 'Devices', 299, NULL, 4.8, 178, '🌡️', true, false),
('Bandage Roll 5m', 'First Aid', 45, NULL, 4.4, 312, '🩹', true, false),
('Zinc Tablets 50mg', 'Supplements', 180, 220, 4.6, 289, '⚡', true, false);