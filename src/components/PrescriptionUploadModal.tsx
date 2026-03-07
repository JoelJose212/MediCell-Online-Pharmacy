import { useState, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Upload,
  FileImage,
  FileText,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Pill,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface PrescriptionUploadModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUploadComplete?: (data: UploadedPrescription) => void;
  onConfirm?: (medicines: string[]) => void;
}

export interface UploadedPrescription {
  file: File;
  preview: string;
  medicines: string[];
  uploadedAt: Date;
}

type UploadState = "idle" | "uploading" | "reading" | "success" | "error";

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

// Mock medicines for OCR simulation (matching actual database entries)
const MOCK_MEDICINES = [
  "Amoxicillin 250mg",
  "Paracetamol 250mg",
  "Omeprazole 20mg",
  "Metformin 500mg",
  "Cetirizine 10mg",
  "Ibuprofen 400mg",
  "Azithromycin 250 mg",
  "Diclofenac 50mg",
];

const PrescriptionUploadModal = ({
  open,
  onOpenChange,
  onUploadComplete,
  onConfirm,
}: PrescriptionUploadModalProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [medicines, setMedicines] = useState<string[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);

  const resetState = useCallback(() => {
    setFile(null);
    setPreview(null);
    setUploadState("idle");
    setProgress(0);
    setError(null);
    setMedicines([]);
    setIsDragOver(false);
  }, []);

  const validateFile = (file: File): string | null => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return "Invalid file format. Please upload a JPG, PNG, WebP, or PDF file.";
    }
    if (file.size > MAX_FILE_SIZE) {
      return "File is too large. Maximum size is 10MB.";
    }
    return null;
  };

  const generatePreview = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (file.type === "application/pdf") {
        resolve("pdf");
      } else {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      }
    });
  };

  const simulateOCR = (): Promise<string[]> => {
    return new Promise((resolve) => {
      // Simulate OCR processing time
      setTimeout(() => {
        // Randomly select 2-5 medicines from the mock list
        const count = Math.floor(Math.random() * 4) + 2;
        const shuffled = [...MOCK_MEDICINES].sort(() => 0.5 - Math.random());
        resolve(shuffled.slice(0, count));
      }, 2000);
    });
  };

  const processFile = async (selectedFile: File) => {
    setError(null);
    
    const validationError = validateFile(selectedFile);
    if (validationError) {
      setError(validationError);
      return;
    }

    setFile(selectedFile);
    setUploadState("uploading");

    try {
      // Generate preview
      const previewUrl = await generatePreview(selectedFile);
      setPreview(previewUrl);

      // Simulate upload progress
      for (let i = 0; i <= 100; i += 10) {
        await new Promise((r) => setTimeout(r, 100));
        setProgress(i);
      }

      // Simulate OCR reading
      setUploadState("reading");
      setProgress(0);
      
      // Animate reading progress
      const readingInterval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 5, 90));
      }, 100);

      const extractedMedicines = await simulateOCR();
      
      clearInterval(readingInterval);
      setProgress(100);
      setMedicines(extractedMedicines);
      setUploadState("success");

      // Notify parent component
      if (onUploadComplete) {
        onUploadComplete({
          file: selectedFile,
          preview: previewUrl,
          medicines: extractedMedicines,
          uploadedAt: new Date(),
        });
      }
    } catch (err) {
      setError("An error occurred while processing your file. Please try again.");
      setUploadState("error");
    }
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      processFile(droppedFile);
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      processFile(selectedFile);
    }
  };

  const handleClose = () => {
    resetState();
    onOpenChange(false);
  };

  const handleUploadAnother = () => {
    resetState();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Upload className="h-5 w-5 text-primary" />
            Upload Prescription
          </DialogTitle>
          <DialogDescription>
            Upload your prescription image or PDF. We'll extract the medicine details for you.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Error Alert */}
          {error && (
            <Alert variant="destructive" className="animate-fade-in">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Upload Area - Only show when idle or error */}
          {(uploadState === "idle" || uploadState === "error") && (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={cn(
                "relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200",
                isDragOver
                  ? "border-primary bg-primary/5 scale-[1.02]"
                  : "border-border hover:border-primary/50 hover:bg-muted/50"
              )}
            >
              <input
                type="file"
                accept={ACCEPTED_TYPES.join(",")}
                onChange={handleFileSelect}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div className="space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <Upload className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <p className="text-lg font-medium text-foreground">
                    {isDragOver ? "Drop your file here" : "Drag & drop your prescription"}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    or click to browse files
                  </p>
                </div>
                <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <FileImage className="h-4 w-4" />
                    JPG, PNG, WebP
                  </span>
                  <span className="flex items-center gap-1">
                    <FileText className="h-4 w-4" />
                    PDF
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">Max file size: 10MB</p>
              </div>
            </div>
          )}

          {/* Processing States */}
          {(uploadState === "uploading" || uploadState === "reading") && (
            <div className="space-y-4 animate-fade-in">
              {/* Preview */}
              {preview && (
                <div className="relative rounded-lg overflow-hidden bg-muted aspect-video flex items-center justify-center">
                  {preview === "pdf" ? (
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <FileText className="h-16 w-16" />
                      <span className="text-sm font-medium">{file?.name}</span>
                    </div>
                  ) : (
                    <img
                      src={preview}
                      alt="Prescription preview"
                      className="max-h-48 object-contain"
                    />
                  )}
                  <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                    <div className="text-center space-y-3">
                      <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
                      <p className="text-sm font-medium text-foreground">
                        {uploadState === "uploading"
                          ? "Uploading prescription..."
                          : "Reading prescription..."}
                      </p>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {uploadState === "uploading" ? "Uploading" : "Analyzing"}
                  </span>
                  <span className="text-foreground font-medium">{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </div>
          )}

          {/* Success State */}
          {uploadState === "success" && (
            <div className="space-y-4 animate-fade-in">
              {/* Success Header */}
              <div className="flex items-center gap-3 p-4 bg-success/10 rounded-lg border border-success/20">
                <CheckCircle2 className="h-6 w-6 text-success flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground">
                    Prescription uploaded successfully!
                  </p>
                  <p className="text-sm text-muted-foreground">
                    We've extracted the following medicines from your prescription.
                  </p>
                </div>
              </div>

              {/* Preview Thumbnail */}
              {preview && (
                <div className="rounded-lg overflow-hidden bg-muted p-4 flex items-center gap-4">
                  {preview === "pdf" ? (
                    <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText className="h-8 w-8 text-primary" />
                    </div>
                  ) : (
                    <img
                      src={preview}
                      alt="Prescription"
                      className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{file?.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {file && (file.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </div>
              )}

              {/* Medicines List */}
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground flex items-center gap-2">
                  <Pill className="h-5 w-5 text-primary" />
                  Medicines Requested ({medicines.length})
                </h4>
                <ul className="space-y-2">
                  {medicines.map((medicine, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg animate-fade-in"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-medium text-primary">
                          {index + 1}
                        </span>
                      </div>
                      <span className="font-medium text-foreground">{medicine}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <Button
                  variant="outline"
                  onClick={handleUploadAnother}
                  className="flex-1"
                >
                  Upload Another
                </Button>
                <Button onClick={() => {
                  if (onConfirm) {
                    onConfirm(medicines);
                  }
                  handleClose();
                }} className="flex-1">
                  Confirm & Continue
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PrescriptionUploadModal;
