import { useState } from "react";
import { useLabour } from "@/context/LabourContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { LabourForm } from "@/components/forms/LabourForm";

export function AddLabourModal() {
  const { isAddModalOpen, setIsAddModalOpen, addLabour } = useLabour();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (labour) => {
    setLoading(true); // start loading
    try {
      await addLabour(labour); // wait for API call
      setIsAddModalOpen(false); // close modal
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false); // stop loading
    }
  };

  return (
    <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Labour</DialogTitle>
        </DialogHeader>
        <LabourForm
          onSubmit={handleSubmit}
          onCancel={() => setIsAddModalOpen(false)}
          loading={loading}
        />
      </DialogContent>
    </Dialog>
  );
}
