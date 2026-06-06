import axios from "axios";
import { safeParse } from "valibot";
import { DraftProductSchema, ProductSchema, ProductsSchema } from "../schemas";
import type { ProductData, ProductType } from "../types";

export const getProducts = async () => {
  try {
    const url = `${import.meta.env.VITE_PRODUCT_URL}/api/products`;
    const { data } = await axios.get(url);
    const result = safeParse(ProductsSchema, data.data);
    if (result.success) {
      return result.output;
    }
  } catch (error) {
    console.log(error);
  }
};

export const addProduct = async (product: ProductData) => {
  try {
    const url = `${import.meta.env.VITE_PRODUCT_URL}/api/products`;
    const result = safeParse(DraftProductSchema, {
      name: product.name,
      price: +product.price,
    });
    if (result.success) {
      await axios.post(url, result.output);
    }
  } catch (error) {
    console.log(error);
  }
};

export const getProductById = async (id: ProductType["id"]) => {
  try {
    const url = `${import.meta.env.VITE_PRODUCT_URL}/api/products/${id}`;
    const { data } = await axios.get(url);
    const result = safeParse(ProductSchema, data.data);
    if (result.success) {
      return result.output;
    }
  } catch (error) {
    console.log(error);
  }
};

export const updateProduct = async (
  product: ProductData,
  id: ProductType["id"],
) => {
  try {
    const url = `${import.meta.env.VITE_PRODUCT_URL}/api/products/${id}`;
    const result = safeParse(ProductSchema, {
      id: id,
      name: product.name,
      price: +product.price,
    });
    if (result.success) {
      await axios.put(url, result.output);
    }
  } catch (error) {
    console.log(error);
  }
};

export const deleteProduct = async (id: ProductType["id"]) => {
  try {
    const url = `${import.meta.env.VITE_PRODUCT_URL}/api/products/${id}`;
    await axios.delete(url);
  } catch (error) {
    console.log(error);
  }
};
