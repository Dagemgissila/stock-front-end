import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Labour } from "@/types";
import { labourSchema, LabourFormData } from "@/schemas/labourSchema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ImageUpload } from "@/components/reusable/ImageUpload";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

interface LabourFormProps {
  labour?: Labour | null;
  onSubmit: (labour: Labour) => void;
  onCancel: () => void;
  loading: boolean;
}

export function LabourForm({ labour, onSubmit, onCancel, loading }: LabourFormProps) {
  const [currentSkill, setCurrentSkill] = useState("");

  const form = useForm<LabourFormData>({
    resolver: zodResolver(labourSchema),
    defaultValues: {
      full_name: "",
      phone_number: "",
      profession: "",
      bio: "",
      image: "",
      skills: [],
    },
  });

  // Reset form when editing existing labour
  useEffect(() => {
    if (labour) {
      form.reset({
        full_name: labour.full_name,
        phone_number: labour.phone_number,
        profession: labour.profession,
        bio: labour.bio || "",
        image: labour.image || "",
        skills: labour.skills || [],
      });
    }
  }, [labour, form]);

  const handleSubmit = (data: LabourFormData) => {
    onSubmit({
      id: labour?.id,
      ...data,
    } as Labour);
  };

  const addSkill = () => {
    const skills = form.getValues("skills");
    if (currentSkill.trim() && !skills.some(s => s.skill === currentSkill.trim())) {
      form.setValue("skills", [...skills, { skill: currentSkill.trim() }]);
      setCurrentSkill("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    const skills = form.getValues("skills");
    form.setValue("skills", skills.filter(s => s.skill !== skillToRemove));
  };


  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="space-y-6"
      >
        {/* Full Name */}
        <FormField
          control={form.control}
          name="full_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter labour name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Phone Number */}
        <FormField
          control={form.control}
          name="phone_number"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone Number</FormLabel>
              <FormControl>
                <Input placeholder="+1 234 567 8900" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Profession */}
        <FormField
          control={form.control}
          name="profession"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Profession</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Electrician, Plumber" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Bio */}
        <FormField
          control={form.control}
          name="bio"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Bio</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Describe the labour's expertise"
                  {...field}
                  rows={3}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Image */}
        <FormField
          control={form.control}
          name="image"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Profile Image</FormLabel>
              <FormControl>
                <ImageUpload value={field.value} onChange={field.onChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Skills */}
        <FormField
          control={form.control}
          name="skills"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Skills</FormLabel>
              <div className="flex gap-2">
                <Input
                  placeholder="Add a skill"
                  value={currentSkill}
                  onChange={(e) => setCurrentSkill(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSkill();
                    }
                  }}
                />
                <Button type="button" onClick={addSkill}>
                  Add
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {field.value.map((s) => (
                  <Badge key={s.skill} variant="secondary" className="gap-1">
                    {s.skill}
                    <X className="h-3 w-3 cursor-pointer" onClick={() => removeSkill(s.skill)} />
                  </Badge>
                ))}

              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Submit / Cancel */}
        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          {/* <Button type="submit">{labour ? "Update" : "Create"} Labour</Button> */}

          <Button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save Labour"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
