import { array, number, object, string } from "valibot";

export const ProductSchema = object({
  id: number(),
  name: string(),
  price: number(),
});

export const DraftProductSchema = object({
  name: string(),
  price: number(),
});

export const ProductsSchema = array(ProductSchema);
