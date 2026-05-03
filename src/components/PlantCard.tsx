import { Calendar, Droplet, Sun } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter } from "./ui/card";

interface PlantCardProps {
  id: string;
  name: string;
  scientificName?: string;
  image: string;
  description?: string;
  careLevel?: string;
  sunlight?: string;
  watering?: string;
  lastWatered?: string;
  reminderDate?: string;
  onAdd?: () => void;
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  showActions?: "search" | "garden";
}

const careLevelColor: Record<string, string> = {
  Easy: "bg-[#4CAF50] text-white",
  Moderate: "bg-[#FF9800] text-white",
  Advanced: "bg-[#F44336] text-white",
};

const PlantCard = ({
  name,
  scientificName,
  image,
  description,
  careLevel,
  sunlight,
  watering,
  lastWatered,
  reminderDate,
  onAdd,
  onView,
  onEdit,
  onDelete,
  showActions = "search",
}: PlantCardProps) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <Card
      className="overflow-hidden border-0 transition-all duration-300 ease-in-out hover:-translate-y-1 group"
      style={{
        background: "linear-gradient(145deg,#ffffff,#f4faf5)",
        borderRadius: "20px",
        boxShadow: "0 6px 20px rgba(0,0,0,0.05)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 12px 32px rgba(76,175,80,0.15)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 6px 20px rgba(0,0,0,0.05)";
      }}
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden" style={{ borderRadius: "20px 20px 0 0" }}>
        {!imgLoaded && !imgError && (
          <div className="absolute inset-0 bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] animate-pulse" />
        )}
        <img
          src={
            imgError
              ? "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600&h=400&fit=crop&auto=format"
              : image
          }
          alt={name}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
            imgLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImgLoaded(true)}
          onError={() => { setImgError(true); setImgLoaded(true); }}
        />
        {/* Subtle gradient overlay at bottom */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/20 to-transparent" />
        {careLevel && (
          <div
            className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold shadow-md ${
              careLevelColor[careLevel] ?? "bg-[#4CAF50] text-white"
            }`}
          >
            {careLevel}
          </div>
        )}
      </div>

      <CardContent className="p-5">
        <h3 className="font-semibold text-lg mb-0.5" style={{ color: "#1B5E20" }}>{name}</h3>
        {scientificName && (
          <p className="text-xs italic mb-2" style={{ color: "#4E6E5D" }}>{scientificName}</p>
        )}
        {description && (
          <p className="text-sm line-clamp-2 mb-3" style={{ color: "#4E6E5D" }}>{description}</p>
        )}

        {showActions === "search" && (
          <div className="flex flex-wrap gap-3 text-xs mt-1">
            {sunlight && (
              <div className="flex items-center gap-1.5 bg-[#FFF9C4]/80 text-[#F57F17] px-2.5 py-1 rounded-full">
                <Sun className="w-3.5 h-3.5" />
                <span>{sunlight}</span>
              </div>
            )}
            {watering && (
              <div className="flex items-center gap-1.5 bg-[#E3F2FD]/80 text-[#1565C0] px-2.5 py-1 rounded-full">
                <Droplet className="w-3.5 h-3.5" />
                <span>{watering}</span>
              </div>
            )}
          </div>
        )}

        {showActions === "garden" && (
          <div className="space-y-2 text-sm">
            {lastWatered && (
              <div className="flex items-center gap-2 text-[#4E6E5D]">
                <Droplet className="w-4 h-4 text-[#4CAF50]" />
                <span>Last watered: {lastWatered}</span>
              </div>
            )}
            {reminderDate && (
              <div className="flex items-center gap-2 font-medium text-[#2E7D32]">
                <Calendar className="w-4 h-4" />
                <span>Reminder: {reminderDate}</span>
              </div>
            )}
          </div>
        )}
      </CardContent>

      <CardFooter className="px-5 pb-5 pt-0 flex gap-2">
        {showActions === "search" && onAdd && (
          <Button onClick={onAdd} variant="hero" className="w-full">
            Add to Garden
          </Button>
        )}
        {showActions === "garden" && (
          <>
            {onView && (
              <Button onClick={onView} variant="outline" size="sm" className="flex-1">
                View
              </Button>
            )}
            {onEdit && (
              <Button onClick={onEdit} variant="default" size="sm" className="flex-1">
                Edit
              </Button>
            )}
            {onDelete && (
              <Button onClick={onDelete} variant="destructive" size="sm" className="flex-1">
                Delete
              </Button>
            )}
          </>
        )}
      </CardFooter>
    </Card>
  );
};

export default PlantCard;
