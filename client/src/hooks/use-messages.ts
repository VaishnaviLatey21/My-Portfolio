import { useMutation } from "@tanstack/react-query";
import { api, type MessageInput } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

export function useCreateMessage() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: MessageInput) => {
      // Pre-validate before sending
      const validated = api.messages.create.input.parse(data);
      
      const res = await fetch(api.messages.create.path, {
        method: api.messages.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        let errorData: unknown = null;
        try {
          errorData = await res.json();
        } catch {
          errorData = null;
        }

        if (res.status === 400) {
          // Safely parse the error response based on our shared contract
          const error = api.messages.create.responses[400].parse(errorData);
          throw new Error(error.message || "Validation failed");
        }
        if (res.status === 500 && errorData) {
          const error = api.messages.create.responses[500].safeParse(errorData);
          if (error.success) {
            throw new Error(error.data.message);
          }
        }
        throw new Error("Failed to send message. Please try again later.");
      }

      return api.messages.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Message Sent",
        description: "Thank you! I will get back to you as soon as possible.",
        variant: "default",
      });
    },
    onError: (error) => {
      console.error("[Message Mutation Error]", error);
      toast({
        title: "Transmission Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
