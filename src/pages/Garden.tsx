import { useState, useEffect } from "react";
import { Leaf, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PlantCard from "@/components/PlantCard";
import { Button } from "@/components/ui/button";
import { getGardenPlants, deletePlant, updatePlant, Plant } from "@/lib/storage";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const Garden = () => {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [reminderDate, setReminderDate] = useState("");
  const [reminderTime, setReminderTime] = useState("");
  const [reminderNote, setReminderNote] = useState("");
  const [lastWateredDate, setLastWateredDate] = useState("");

  useEffect(() => {
    loadPlants();
  }, []);

  const loadPlants = () => {
    const gardenPlants = getGardenPlants();
    setPlants(gardenPlants);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to remove this plant from your garden?")) {
      deletePlant(id);
      loadPlants();
      toast.success("Plant removed from garden");
    }
  };

  const handleEdit = (plant: Plant) => {
    setSelectedPlant(plant);
    setLastWateredDate(plant.lastWatered || "");
    setReminderDate(plant.reminder?.date || "");
    setReminderTime(plant.reminder?.time || "");
    setReminderNote(plant.reminder?.note || "");
    setIsEditModalOpen(true);
  };

  const handleView = (plant: Plant) => {
    setSelectedPlant(plant);
    setIsViewModalOpen(true);
  };

  const handleSaveEdit = () => {
    if (!selectedPlant) return;

    const updates: Partial<Plant> = {
      lastWatered: lastWateredDate || undefined,
    };

    if (reminderDate && reminderTime) {
      updates.reminder = {
        date: reminderDate,
        time: reminderTime,
        note: reminderNote,
      };
    } else {
      updates.reminder = undefined;
    }

    updatePlant(selectedPlant.id, updates);
    loadPlants();
    setIsEditModalOpen(false);
    toast.success("Plant updated successfully! ✨");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8 animate-fade-in">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: "#1B5E20" }}>My Garden</h1>
              <p style={{ color: "#4E6E5D" }}>
                {plants.length === 0
                  ? "Your garden is empty. Start by adding plants!"
                  : `${plants.length} plant${plants.length !== 1 ? "s" : ""} in your garden`}
              </p>
            </div>
            <Link to="/search">
              <Button variant="hero" size="lg">
                <Plus className="w-5 h-5 mr-2" />
                Add Plant
              </Button>
            </Link>
          </div>

          {plants.length === 0 ? (
            <div className="text-center py-20 animate-fade-in">
              <div className="w-24 h-24 bg-secondary rounded-full mx-auto mb-6 flex items-center justify-center">
                <Leaf className="w-12 h-12 text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-semibold mb-4">No plants yet</h2>
              <p className="text-muted-foreground mb-6">
                Start building your digital garden by adding your first plant
              </p>
              <Link to="/search">
                <Button variant="hero">Browse Plants</Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
              {plants.map((plant) => (
                <PlantCard
                  key={plant.id}
                  id={plant.id}
                  name={plant.name}
                  scientificName={plant.scientificName}
                  image={plant.image}
                  lastWatered={plant.lastWatered}
                  reminderDate={
                    plant.reminder ? `${plant.reminder.date} at ${plant.reminder.time}` : undefined
                  }
                  showActions="garden"
                  onView={() => handleView(plant)}
                  onEdit={() => handleEdit(plant)}
                  onDelete={() => handleDelete(plant.id)}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* View Modal */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedPlant?.name}</DialogTitle>
            <DialogDescription>{selectedPlant?.scientificName}</DialogDescription>
          </DialogHeader>
          {selectedPlant && (
            <div className="space-y-4">
              <img
                src={selectedPlant.image}
                alt={selectedPlant.name}
                className="w-full h-64 object-cover rounded-lg"
              />
              <p className="text-muted-foreground">{selectedPlant.description}</p>
              {selectedPlant.lastWatered && (
                <p className="text-sm">
                  <strong>Last watered:</strong> {selectedPlant.lastWatered}
                </p>
              )}
              {selectedPlant.reminder && (
                <div className="bg-primary/10 p-4 rounded-lg">
                  <p className="font-semibold mb-2">Upcoming Reminder</p>
                  <p className="text-sm">
                    {selectedPlant.reminder.date} at {selectedPlant.reminder.time}
                  </p>
                  {selectedPlant.reminder.note && (
                    <p className="text-sm text-muted-foreground mt-1">{selectedPlant.reminder.note}</p>
                  )}
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit {selectedPlant?.name}</DialogTitle>
            <DialogDescription>Update care information and reminders</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="lastWatered">Last Watered Date</Label>
              <Input
                id="lastWatered"
                type="date"
                value={lastWateredDate}
                onChange={(e) => setLastWateredDate(e.target.value)}
                className="mt-1"
              />
            </div>

            <div className="border-t pt-4">
              <h3 className="font-semibold mb-3">Set Reminder</h3>
              <div className="space-y-3">
                <div>
                  <Label htmlFor="reminderDate">Reminder Date</Label>
                  <Input
                    id="reminderDate"
                    type="date"
                    value={reminderDate}
                    onChange={(e) => setReminderDate(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="reminderTime">Reminder Time</Label>
                  <Input
                    id="reminderTime"
                    type="time"
                    value={reminderTime}
                    onChange={(e) => setReminderTime(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="reminderNote">Note</Label>
                  <Textarea
                    id="reminderNote"
                    placeholder="e.g., Water thoroughly, check soil moisture"
                    value={reminderNote}
                    onChange={(e) => setReminderNote(e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
            </div>

            <Button onClick={handleSaveEdit} variant="hero" className="w-full">
              Save Changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default Garden;
