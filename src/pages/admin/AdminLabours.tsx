import { useEffect, useState } from "react";
import { useLabour } from "@/context/LabourContext";
import { Button } from "@/components/ui/button";
import { AddLabourModal } from "@/components/modals/AddLabourModal";
import { EditLabourSheet } from "@/components/modals/EditLabourSheet";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Pencil, Trash2, Star } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { PaginationControls } from "@/components/reusable/PaginationControls";

export default function AdminLabours() {
  const {
    labours,
    deleteLabour,
    setIsAddModalOpen,
    setIsEditSheetOpen,
    setSelectedLabour,
  } = useLabour();

  const [searchQuery, setSearchQuery] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredLabours = labours.filter((labour) =>
    labour.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    labour.profession.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredLabours.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedLabours = filteredLabours.slice(startIndex, startIndex + itemsPerPage);


  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      await deleteLabour(deleteId);
    } catch (error) {
      console.log(error);
    }
  };




  return (
    <div className="space-y-4 lg:space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold mb-1 lg:mb-2">Labour Management</h1>
          <p className="text-sm lg:text-base text-muted-foreground">
            Manage your labour workforce
          </p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)} size="sm" className="sm:size-default">
          <Plus className="mr-2 h-4 w-4" />
          Add Labour
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search labours..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="border rounded-lg overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-[200px]">Labour</TableHead>
              <TableHead className="min-w-[200px]">Phone Number</TableHead>
              <TableHead className="min-w-[120px]">Profession</TableHead>
              <TableHead className="min-w-[150px]">Skills</TableHead>
              {/* <TableHead className="min-w-[100px]">Status</TableHead> */}
              <TableHead className="text-right min-w-[120px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedLabours.map((labour) => (
              <TableRow key={labour.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <img
                      src={labour.image instanceof File ? URL.createObjectURL(labour.image) : labour.image}
                      alt={labour.full_name}
                      className="h-10 w-10 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-medium truncate">{labour.full_name}</p>
                      {/* <p className="text-sm text-muted-foreground truncate">{labour.experience}</p> */}
                    </div>
                  </div>
                </TableCell>
                <TableCell>{labour.phone_number}</TableCell>
                <TableCell>{labour.profession}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {(() => {
                      let skills = [];

                      try {
                        // Parse only when string
                        skills = typeof labour.skills === "string"
                          ? JSON.parse(labour.skills)
                          : labour.skills || [];
                      } catch {
                        skills = [];
                      }

                      return skills.map((item: any, index: number) => (
                        <Badge key={index} variant="outline" className="text-xs whitespace-nowrap">
                          {item.skill}
                        </Badge>
                      ));
                    })()}
                  </div>
                </TableCell>




                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setSelectedLabour(labour);
                        setIsEditSheetOpen(true);
                      }}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setDeleteId(labour.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      <AddLabourModal />
      <EditLabourSheet />

      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the labour
              from the system.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
