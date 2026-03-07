import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface MedicineData {
  name: string;
  category: string;
  price: number;
  original_price: number | null;
  description: string | null;
  image: string;
  in_stock: boolean;
  prescription: boolean;
  rating: number;
  reviews: number;
}

export const useAdminMedicines = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const createMedicine = useMutation({
    mutationFn: async (data: MedicineData) => {
      const { data: medicine, error } = await supabase
        .from("medicines")
        .insert([data])
        .select()
        .single();

      if (error) throw error;
      return medicine;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["medicines"] });
      toast({
        title: "Medicine added",
        description: "The medicine has been added successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error adding medicine",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const updateMedicine = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: MedicineData }) => {
      const { data: medicine, error } = await supabase
        .from("medicines")
        .update(data)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return medicine;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["medicines"] });
      toast({
        title: "Medicine updated",
        description: "The medicine has been updated successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error updating medicine",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const deleteMedicine = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("medicines")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["medicines"] });
      toast({
        title: "Medicine deleted",
        description: "The medicine has been deleted successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error deleting medicine",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  return {
    createMedicine,
    updateMedicine,
    deleteMedicine,
  };
};
