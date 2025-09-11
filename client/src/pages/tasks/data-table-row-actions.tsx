import { type Row } from "@tanstack/react-table";
import { Loader, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { statuses } from "./chips";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";
import type { Task } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { BASE_URL } from "@/constant";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

interface DataTableRowActionsProps<TData> {
  row: Row<TData>;
}

const FormSchema = z.object({
  id: z.number().optional(),
  description: z.string().trim().optional(),
  status: z.enum(["done", "in_progress", "pending"]).optional(),
  title: z
    .string()
    .trim()
    .min(2, { message: "Title must be at least 2 characters." })
    .optional(),
});

async function editTask(data: z.infer<typeof FormSchema>) {
  await axios.patch(BASE_URL + "/tasks/" + data.id, data);
}
async function deleteTask(id: number) {
  await axios.delete(BASE_URL + "/tasks/" + id);
}

export function DataTableRowActions<TData>({
  row,
}: DataTableRowActionsProps<TData>) {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);
  const singleTask = row.original as Task;

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      status: singleTask.status,
      description: singleTask.description,
      title: singleTask.title,
    },
  });

  const mutationEdit = useMutation({
    mutationFn: editTask,
    onSuccess: async () => {
      setOpen(false);
      toast.success("Task updated successfully!");
      // If you're invalidating a single query
      await queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error) && error.status == 409) {
        form.setError("title", error.response?.data);
      } else {
        toast.error("Something went wrong");
      }
    },
  });

  const mutationDelete = useMutation({
    mutationFn: deleteTask,
    onSuccess: async () => {
      // If you're invalidating a single query
      await queryClient.invalidateQueries({ queryKey: ["tasks"] });
      toast.error("Task deleted successfully!");
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    mutationEdit.mutate({ id: singleTask.id, ...data });
  }

  async function handleChangeStatus(
    status: "done" | "in_progress" | "pending"
  ) {
    mutationEdit.mutate({ id: singleTask.id, status });
  }

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DropdownMenu
          modal={false}
          open={openDropdown}
          onOpenChange={setOpenDropdown}
        >
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="flex h-8 w-8 p-0 data-[state=open]:bg-muted"
            >
              <MoreHorizontal />
              <span className="sr-only">Open menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[160px]">
            <DropdownMenuItem
              onClick={() => mutationDelete.mutate(singleTask.id)}
              className="flex justify-between items-center"
            >
              Delete Task
              <Trash2 />
            </DropdownMenuItem>
            <DialogTrigger asChild>
              <DropdownMenuItem className="flex justify-between items-center">
                Edit Task
                <Pencil />
              </DropdownMenuItem>
            </DialogTrigger>
            <DropdownMenuSeparator />
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Status</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuRadioGroup
                  onValueChange={(value) => {
                    handleChangeStatus(
                      value as "done" | "in_progress" | "pending"
                    );
                  }}
                  value={singleTask.status}
                >
                  {statuses.map((status) => (
                    <DropdownMenuRadioItem
                      key={status.label}
                      value={status.value}
                    >
                      {status.label}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuContent>
        </DropdownMenu>
        <DialogContent className="w-full max-w-xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Task</DialogTitle>
            <DialogDescription>
              Change your task. Click update when you're done.
            </DialogDescription>
          </DialogHeader>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="grid gap-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input placeholder="Title" {...field} />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us a little bit about the task"
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select a status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="done">Done</SelectItem>
                          <SelectItem value="in_progress">
                            In Progress
                          </SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                        </SelectContent>
                      </Select>

                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <DialogFooter className="mt-4">
                <Button disabled={mutationEdit.isPending} type="submit">
                  {mutationEdit.isPending && (
                    <Loader className="animate-spin" />
                  )}{" "}
                  Update
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </>
  );
}
