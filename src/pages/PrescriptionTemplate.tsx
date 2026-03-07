import { Button } from "@/components/ui/button";
import { Download, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PrescriptionTemplate = () => {
  const navigate = useNavigate();

  const handleDownload = () => {
    window.print();
  };

  return (
    <>
      {/* Controls - hidden when printing */}
      <div className="print:hidden bg-background border-b border-border sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate(-1)} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <Button onClick={handleDownload} className="gap-2">
            <Download className="h-4 w-4" />
            Download as PDF
          </Button>
        </div>
      </div>

      {/* Prescription Template */}
      <div className="max-w-3xl mx-auto p-8 print:p-0 print:max-w-none">
        <div className="bg-white text-black border border-gray-300 print:border-none rounded-lg print:rounded-none shadow-lg print:shadow-none">
          {/* Header */}
          <div className="border-b-2 border-blue-600 p-6 text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <span className="text-3xl">⚕️</span>
              <h1 className="text-2xl font-bold text-blue-800 tracking-wide">
                MediCare Clinic
              </h1>
            </div>
            <p className="text-sm text-gray-600">
              123 Health Street, Bhilai, Durg, Chhattisgarh - 490026
            </p>
            <p className="text-sm text-gray-600">
              Phone: +91 98765 43210 | Email: clinic@medicare.com
            </p>
          </div>

          {/* Doctor Info */}
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-start">
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                Dr. Rajesh Kumar
              </h2>
              <p className="text-sm text-gray-600">MBBS, MD (General Medicine)</p>
              <p className="text-sm text-gray-600">Reg. No: CG/12345/2020</p>
            </div>
            <div className="text-right text-sm text-gray-600">
              <p>OPD Hours: 10:00 AM - 1:00 PM</p>
              <p>Evening: 5:00 PM - 8:00 PM</p>
              <p>Closed: Sundays</p>
            </div>
          </div>

          {/* Patient Details */}
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex gap-2">
                <span className="font-semibold text-gray-700">Patient Name:</span>
                <span className="border-b border-gray-400 flex-1 min-h-[1.5em]"></span>
              </div>
              <div className="flex gap-2">
                <span className="font-semibold text-gray-700">Date:</span>
                <span className="border-b border-gray-400 flex-1 min-h-[1.5em]"></span>
              </div>
              <div className="flex gap-2">
                <span className="font-semibold text-gray-700">Age/Gender:</span>
                <span className="border-b border-gray-400 flex-1 min-h-[1.5em]"></span>
              </div>
              <div className="flex gap-2">
                <span className="font-semibold text-gray-700">Phone:</span>
                <span className="border-b border-gray-400 flex-1 min-h-[1.5em]"></span>
              </div>
            </div>
          </div>

          {/* Rx Symbol & Medicines */}
          <div className="px-6 py-6 min-h-[400px]">
            <div className="flex items-start gap-4">
              <span className="text-4xl font-serif font-bold text-blue-700 leading-none">
                ℞
              </span>
              <div className="flex-1 space-y-1">
                {/* Medicine lines */}
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="flex items-end gap-3 py-2">
                    <span className="text-sm font-medium text-gray-500 w-6">
                      {i + 1}.
                    </span>
                    <div className="flex-1 border-b border-gray-300 min-h-[1.5em]"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Advice Section */}
          <div className="px-6 py-4 border-t border-gray-200">
            <p className="font-semibold text-gray-700 mb-2">Advice:</p>
            <div className="space-y-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="border-b border-gray-300 min-h-[1.5em]"
                ></div>
              ))}
            </div>
          </div>

          {/* Follow-up & Signature */}
          <div className="px-6 py-6 border-t border-gray-200 flex justify-between items-end">
            <div>
              <p className="font-semibold text-gray-700">Follow-up Date:</p>
              <div className="border-b border-gray-400 w-48 min-h-[1.5em] mt-1"></div>
            </div>
            <div className="text-center">
              <div className="border-b border-gray-400 w-48 min-h-[3em]"></div>
              <p className="text-sm text-gray-600 mt-1">
                Doctor's Signature & Stamp
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-blue-50 px-6 py-3 text-center text-xs text-gray-500 border-t border-blue-200">
            <p>
              This prescription is valid for 30 days from the date of issue. •
              Please carry this prescription when purchasing medicines.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default PrescriptionTemplate;
