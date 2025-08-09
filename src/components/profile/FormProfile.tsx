import { useProfileActions } from "@/hooks/useProfileActions";
import { profileZodSchema } from "@/lib/zodSchemas";

import type { ProfileZodSchemaType } from "@/lib/zodSchemas";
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
import { Mail } from "lucide-react";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import type { User } from "firebase/auth";

interface Props {
  user: User;
}
const FormProfile = ({ user }: Props) => {
  const { loading, updateProfileData } = useProfileActions();

  const form = useForm<ProfileZodSchemaType>({
    resolver: zodResolver(profileZodSchema),
    defaultValues: {
      displayName: user?.displayName || "",
      photoUrl: user?.photoURL || "",
    },
  });

  const onSubmit = async (data: ProfileZodSchemaType) => {
    const response = await updateProfileData(data);
    if (!response.success) {
      toast.error("Error updating profile");

      return;
    }

    toast.success("Profile updated successfully");
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="displayName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input
                  placeholder="Insert your Display Name"
                  {...field}
                  type="text"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="photoUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Photo URL</FormLabel>
              <FormControl>
                <Input
                  placeholder="Insert your Photo URL"
                  {...field}
                  type="url"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={loading}>
          <Mail className="mr-2" />
          {loading ? "Loading..." : "Update Profile"}
        </Button>
      </form>
    </Form>
  );
};
export default FormProfile;
