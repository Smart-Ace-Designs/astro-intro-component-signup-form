import { defineAction } from "astro:actions";
import { z } from "astro/zod";

export const server = {
  register: defineAction({
    accept: "form",
    input: z.object({
      firstName: z
        .string({ error: "First Name cannot be empty" })
        .trim()
        .min(1, "First Name cannot be empty"),
      lastName: z
        .string({ error: "Last Name cannot be empty" })
        .trim()
        .min(1, "Last Name cannot be empty"),
      email: z
        .string({ error: "Looks like this is not an email" })
        .trim()
        .pipe(z.email({ error: "Looks like this is not an email" })),
      password: z.string({ error: "Password cannot be empty" }).min(1, "Password cannot be empty"),
    }),
    handler: async (input) => {
      return { success: true, email: input.email };
    },
  }),
};
