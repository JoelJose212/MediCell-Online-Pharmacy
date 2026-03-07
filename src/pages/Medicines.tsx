import { useState, useEffect } from "react";
import { useSearchParams, useLocation, useNavigate } from "react-router-dom";
import { Search, Filter, Loader2, Upload } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import MedicineCard from "@/components/MedicineCard";
import PrescriptionBanner from "@/components/PrescriptionBanner";
import PrescriptionUploadModal, { UploadedPrescription } from "@/components/PrescriptionUploadModal";
import { useMedicines, useCategories } from "@/hooks/useMedicines";

const Medicines = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [prescriptionMedicines, setPrescriptionMedicines] = useState<string[] | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const handleConfirmPrescription = (medicines: string[]) => {
    setIsUploadModalOpen(false);
    setPrescriptionMedicines(medicines);
  };

  // Pre-fill search from URL params
  useEffect(() => {
    const prescriptionSearch = searchParams.get("search");
    if (prescriptionSearch) {
      setSearchQuery(prescriptionSearch);
    }
  }, [searchParams]);

  // Get prescription medicines from navigation state
  useEffect(() => {
    const state = location.state as { prescriptionMedicines?: string[] } | null;
    if (state?.prescriptionMedicines) {
      setPrescriptionMedicines(state.prescriptionMedicines);
    }
  }, [location.state]);

  const { data: medicines = [], isLoading, error } = useMedicines();
  const categories = useCategories(medicines);

  const filteredMedicines = medicines.filter((medicine) => {
    const matchesSearch = medicine.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || medicine.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Browse Medicines
            </h1>
            <p className="text-muted-foreground">
              Find quality medicines at affordable prices with fast delivery
            </p>
          </div>
          <Button
            onClick={() => setIsUploadModalOpen(true)}
            className="gap-2 shrink-0"
            variant="outline"
          >
            <Upload className="h-4 w-4" />
            Upload Prescription
          </Button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search medicines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm text-muted-foreground hidden md:inline">
              Filter:
            </span>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Prescription Banner */}
        {prescriptionMedicines && prescriptionMedicines.length > 0 && !isLoading && !error && (
          <PrescriptionBanner
            prescriptionNames={prescriptionMedicines}
            allMedicines={medicines}
            onDismiss={() => setPrescriptionMedicines(null)}
          />
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2 text-muted-foreground">
              Loading medicines...
            </span>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-16">
            <p className="text-6xl mb-4">⚠️</p>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Failed to load medicines
            </h3>
            <p className="text-muted-foreground">
              Please try again later
            </p>
          </div>
        )}

        {/* Results Count */}
        {!isLoading && !error && (
          <p className="text-muted-foreground mb-6">
            Showing {filteredMedicines.length} of {medicines.length} products
          </p>
        )}

        {/* Medicine Grid */}
        {!isLoading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMedicines.map((medicine) => (
              <MedicineCard key={medicine.id} medicine={medicine} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && filteredMedicines.length === 0 && (
          <div className="text-center py-16">
            <p className="text-6xl mb-4">🔍</p>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              No medicines found
            </h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </main>
      <Footer />

      <PrescriptionUploadModal
        open={isUploadModalOpen}
        onOpenChange={setIsUploadModalOpen}
        onConfirm={handleConfirmPrescription}
      />
    </div>
  );
};

export default Medicines;
