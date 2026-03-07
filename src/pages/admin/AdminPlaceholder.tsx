import { useLocation } from "react-router-dom";
import { Construction } from "lucide-react";

export const AdminPlaceholder = () => {
  const location = useLocation();
  const pageName = location.pathname.split("/").pop() || "page";
  const formattedName = pageName.charAt(0).toUpperCase() + pageName.slice(1);

  return (
    <div className="p-6 flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <Construction className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-foreground mb-2">{formattedName}</h1>
        <p className="text-muted-foreground max-w-md">
          This section is under construction. Check back soon for updates!
        </p>
      </div>
    </div>
  );
};
