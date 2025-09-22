import { z } from "zod";

export const userTokenSchema = z.object({
    id: z.string({
        required_error: "ID is required",
        invalid_type_error: "ID must be a string"
    })
});