import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { LabourForm } from "@/components/forms/LabourForm";
import { useLabour } from "@/context/LabourContext";
import { Labour } from "@/types";
import { toast } from "sonner";
import { useState } from "react";

export function EditLabourSheet() {
  const { isEditSheetOpen, setIsEditSheetOpen, selectedLabour, updateLabour } =
    useLabour();
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (labour) => {
    setLoading(true);
    try {
      const payload: Omit<Labour, "id"> = {
        full_name: labour.full_name,
        phone_number: labour.phone_number,
        profession: labour.profession,
        bio: labour.bio,
        image: labour.image,
        skills: labour.skills,
      };
      await updateLabour(selectedLabour.id, payload);
      setIsEditSheetOpen(false);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Sheet open={isEditSheetOpen} onOpenChange={setIsEditSheetOpen}>
      <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Edit Labour</SheetTitle>
        </SheetHeader>
        <div className="mt-6">
          <LabourForm
            labour={selectedLabour}
            onSubmit={handleSubmit}
            onCancel={() => setIsEditSheetOpen(false)}
            loading={loading}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
