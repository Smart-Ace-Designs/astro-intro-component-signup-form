import { defineAction } from "astro:actions";
import { z } from "astro/zod";

export const server = {
  register: defineAction({
    accept: "form",
    input: z.object({
      firstname: z.string().trim().min(1, "First Name cannot be empty"),
      lastName: z.string().trim().min(1, "Last Name cannot be empty"),
      email: z.email("Looks like this is not an email"),
      password: z.string().min(1, "Password cannot be empty"),
    }),
    handler: async (input) => {
      return { success: true, email: input.email };
    },
  }),
};
