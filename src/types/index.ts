import type { InferInput } from "valibot";
import type { DraftProductSchema, ProductSchema } from "../schemas";

export type ProductType = InferInput<typeof ProductSchema>;
export type DraftproductType = InferInput<typeof DraftProductSchema>;

export type ProductData = {
  [k: string]: FormDataEntryValue;
};
