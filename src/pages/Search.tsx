import { useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PlantCard from "@/components/PlantCard";
import { Input } from "@/components/ui/input";
import { plantsDatabase } from "@/lib/plants-data";
import { addPlantToGarden, getGardenPlants } from "@/lib/storage";
import { toast } from "sonner";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const gardenPlants = getGardenPlants();
  const gardenPlantIds = new Set(gardenPlants.map(p => p.id));

  const filteredPlants = plantsDatabase.filter((plant) =>
    plant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    plant.scientificName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddToGarden = (plant: any) => {
    if (gardenPlantIds.has(plant.id)) {
      toast.error("This plant is already in your garden");
      return;
    }

    addPlantToGarden({
      ...plant,
      lastWatered: undefined,
      reminder: undefined,
    });
    toast.success(`✅ ${plant.name} added to your garden!`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: "#1B5E20" }}>
              Find Your Perfect Plant
            </h1>
            <p className="mb-6" style={{ color: "#4E6E5D" }}>
              Browse our collection of {plantsDatabase.length} plants and add them to your garden
            </p>

            <div className="relative max-w-2xl">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search plants by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12"
              />
            </div>
          </div>

          <div className="mb-4 text-sm text-muted-foreground">
            {filteredPlants.length} plant{filteredPlants.length !== 1 ? "s" : ""} found
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
            {filteredPlants.map((plant) => (
              <PlantCard
                key={plant.id}
                id={plant.id}
                name={plant.name}
                scientificName={plant.scientificName}
                image={plant.image}
                description={plant.description}
                careLevel={plant.careLevel}
                sunlight={plant.sunlight}
                watering={plant.watering}
                showActions="search"
                onAdd={() => handleAddToGarden(plant)}
              />
            ))}
          </div>

          {filteredPlants.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-muted-foreground">
                No plants found matching "{searchQuery}"
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Search;
