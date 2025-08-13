import { useTaskActions } from "@/hooks/useTaskActions";
import { taskZodSchema } from "@/lib/zodSchemas";

import type { TaskZodSchemaType } from "@/lib/zodSchemas";
import { useForm } from "react-hook-form";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";

const FormTask = () => {
  const [isPending, startTransition] = useTransition();
  const { createTask } = useTaskActions();

  const form = useForm<TaskZodSchemaType>({
    resolver: zodResolver(taskZodSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });

  function onSubmit(task: TaskZodSchemaType) {
    startTransition(async () => {
      try {
        await createTask(task);
        toast.success("Task created successfully");
        form.reset();
      } catch (error) {
        console.error(error);
        toast.error("Error creating task");
      }
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 my-16">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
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
                <Input placeholder="Description (optional)" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full my-2" disabled={isPending}>
          {isPending ? "Loading..." : "Send"}
        </Button>
      </form>
    </Form>
  );
};
export default FormTask;
