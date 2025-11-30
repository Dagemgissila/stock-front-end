import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { Labour } from "@/types";
import { labourApi } from "@/services/api";
import { toast } from "@/hooks/use-toast";
import { useLocation } from "react-router-dom";

interface LabourContextType {
  labours: Labour[];
  addLabour: (labour: FormData | any) => Promise<void>;
  updateLabour: (id: string, labour: Partial<Labour>) => Promise<void>;
  deleteLabour: (id: string) => Promise<void>;
  getLabourById: (id: string) => Labour | undefined;
  isAddModalOpen: boolean;
  setIsAddModalOpen: (open: boolean) => void;
  isEditSheetOpen: boolean;
  setIsEditSheetOpen: (open: boolean) => void;
  selectedLabour: Labour | null;
  setSelectedLabour: (labour: Labour | null) => void;
}

const LabourContext = createContext<LabourContextType | undefined>(undefined);

export function LabourProvider({ children }: { children: ReactNode }) {
  const [labours, setLabours] = useState<Labour[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditSheetOpen, setIsEditSheetOpen] = useState(false);
  const [selectedLabour, setSelectedLabour] = useState<Labour | null>(null);
  const location = useLocation();

  // fetch all labours
  const fetchLabours = async () => {
    try {
      const data = await labourApi.getAll();
      setLabours(data);
    } catch (error) {
      console.error("Failed to load labours:", error);
    }
  };

  // load once
  useEffect(() => {
    fetchLabours();
  }, [location.pathname]);

  // ADD LABOUR
  const addLabour = async (labourData: any) => {
    try {
      await labourApi.create(labourData);
      await fetchLabours();
      toast({ title: "Labour added successfully" });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Failed to add labour",
        description: error?.response?.data?.message || "Something went wrong",
      });
      throw error;
    }
  };

  // UPDATE LABOUR
  const updateLabour = async (id: string, labour: Partial<Labour>) => {
    console.log("updated labour data", labour);
    try {
      await labourApi.update(id, labour);
      await fetchLabours();
      toast({ title: "Labour updated successfully" });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Failed to update labour",
        description: error?.response?.data?.message || "Something went wrong",
      });
      throw error;
    }
  };

  // DELETE LABOUR
  const deleteLabour = async (id: string) => {
    try {
      await labourApi.delete(id);
      await fetchLabours();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Failed to delete labour",
        description: error?.response?.data?.message || "Something went wrong",
      });
      throw error;
    }
  };

  const getLabourById = (id: string) => {
    return labours.find((labour) => labour.id === id);
  };

  return (
    <LabourContext.Provider
      value={{
        labours,
        addLabour,
        updateLabour,
        deleteLabour,
        getLabourById,
        isAddModalOpen,
        setIsAddModalOpen,
        isEditSheetOpen,
        setIsEditSheetOpen,
        selectedLabour,
        setSelectedLabour,
      }}
    >
      {children}
    </LabourContext.Provider>
  );
}

export function useLabour() {
  const context = useContext(LabourContext);
  if (context === undefined) {
    throw new Error("useLabour must be used within a LabourProvider");
  }
  return context;
}
