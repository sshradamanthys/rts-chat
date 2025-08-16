import { messageZodSchema, type MessageZodSchemaType } from "@/lib/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMessagesActions } from "@/hooks/useMessagesActions";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { useTransition } from "react";

interface Props {
  roomId: string;
}

const FormMessageChat = ({ roomId }: Props) => {
  const [isPending, startTransition] = useTransition(); // [] useTransition()
  const { sendMessage } = useMessagesActions(roomId);

  const form = useForm<MessageZodSchemaType>({
    resolver: zodResolver(messageZodSchema),
    defaultValues: {
      text: "",
    },
  });

  async function onSubmit(data: MessageZodSchemaType) {
    startTransition(async () => {
      try {
        await sendMessage(data.text);
        toast.success("Message sent successfully");

        form.reset();
      } catch (error) {
        console.log(error);
        toast.error("Error sending message");
      }
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="text"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message</FormLabel>
              <FormControl>
                <Input placeholder="new message" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" variant="ghost" disabled={isPending}>
          {isPending ? "Sending..." : "Send"}
        </Button>
      </form>
    </Form>
  );
};
export default FormMessageChat;
