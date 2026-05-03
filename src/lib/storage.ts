// LocalStorage utilities for LeafyCare

export interface Plant {
  id: string;
  name: string;
  scientificName: string;
  image: string;
  description: string;
  lastWatered?: string;
  reminder?: {
    date: string;
    time: string;
    note: string;
  };
}

export interface User {
  email: string;
  name: string;
}

const STORAGE_KEYS = {
  PLANTS: 'leafycare_garden',
  USER: 'leafycare_user',
  REMINDERS: 'leafycare_reminders',
};

// Garden Management
export const getGardenPlants = (): Plant[] => {
  const stored = localStorage.getItem(STORAGE_KEYS.PLANTS);
  return stored ? JSON.parse(stored) : [];
};

export const addPlantToGarden = (plant: Plant): void => {
  const plants = getGardenPlants();
  const exists = plants.find(p => p.id === plant.id);
  if (!exists) {
    plants.push(plant);
    localStorage.setItem(STORAGE_KEYS.PLANTS, JSON.stringify(plants));
  }
};

export const updatePlant = (id: string, updates: Partial<Plant>): void => {
  const plants = getGardenPlants();
  const index = plants.findIndex(p => p.id === id);
  if (index !== -1) {
    plants[index] = { ...plants[index], ...updates };
    localStorage.setItem(STORAGE_KEYS.PLANTS, JSON.stringify(plants));
  }
};

export const deletePlant = (id: string): void => {
  const plants = getGardenPlants();
  const filtered = plants.filter(p => p.id !== id);
  localStorage.setItem(STORAGE_KEYS.PLANTS, JSON.stringify(filtered));
};

// User Management
export const getUser = (): User | null => {
  const stored = localStorage.getItem(STORAGE_KEYS.USER);
  return stored ? JSON.parse(stored) : null;
};

export const saveUser = (user: User): void => {
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
};

export const logout = (): void => {
  localStorage.removeItem(STORAGE_KEYS.USER);
};

// Reminder Management
export const checkReminders = (): void => {
  const plants = getGardenPlants();
  const now = new Date();
  
  plants.forEach(plant => {
    if (plant.reminder) {
      const reminderDateTime = new Date(`${plant.reminder.date}T${plant.reminder.time}`);
      if (reminderDateTime <= now) {
        alert(`💧 Time to water your ${plant.name}!\n\n${plant.reminder.note || 'Check your plant care schedule.'}`);
        // Clear the reminder after showing
        updatePlant(plant.id, { reminder: undefined });
      }
    }
  });
};

// Initialize reminder checking
export const initReminders = (): void => {
  // Check reminders every minute
  setInterval(checkReminders, 60000);
  // Check immediately on init
  checkReminders();
};
