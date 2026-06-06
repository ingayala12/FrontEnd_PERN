import {
  Form,
  Link,
  redirect,
  useActionData,
  useLoaderData,
  type ActionFunctionArgs,
  type LoaderFunctionArgs,
} from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import { getProductById, updateProduct } from "../services/ProductService";
import type { ProductType } from "../types";

export const loader = async ({ params }: LoaderFunctionArgs) => {
  if (params.id) {
    const data = await getProductById(+params.id);
    return data;
  }
};

export const action = async ({ request, params }: ActionFunctionArgs) => {
  const data = Object.fromEntries(await request.formData());
  let error = "Todos los campos son obligatorios";
  if (Object.values(data).includes("")) {
    return error;
  }
  if (params.id) {
    await updateProduct(data, +params.id);
    return redirect("/");
  }
};

const Editproduct = () => {
  const error = useActionData() as string;
  const data = useLoaderData() as ProductType;
  return (
    <>
      <div className="mx-5 bg-white p-10 rounded-lg shadow-md">
        <div className="md:flex justify-between items-center">
          <h2 className="text-4xl font-bold text-gray-700 mb-5 md:mb-0">
            Actualizar Productos
          </h2>
          <Link
            to={"/"}
            className="bg-indigo-600 hover:bg-indigo-500 transition-colors duration-300 cursor-pointer px-5 py-2 rounded text-white font-bold"
          >
            Volver a Productos
          </Link>
        </div>

        <Form method="POST" className="mt-10">
          {error && <ErrorMessage>{error}</ErrorMessage>}
          <div className="flex flex-col mb-2">
            <label
              htmlFor="name"
              className="font-bold text-gray-600 mb-1 text-lg"
            >
              Nombre
            </label>
            <input
              type="text"
              name="name"
              id="name"
              defaultValue={data.name}
              className="border border-gray-400 outline-0 p-2 rounded bg-gray-50"
            />
          </div>
          <div className="flex flex-col mb-3">
            <label
              htmlFor="price"
              className="font-bold text-gray-600 mb-1 text-lg"
            >
              Precio
            </label>
            <input
              type="number"
              name="price"
              id="price"
              defaultValue={data.price}
              className="border border-gray-400 outline-0 p-2 rounded bg-gray-50"
            />
          </div>
          <input
            type="submit"
            value={"Guardar Cambios"}
            className="bg-indigo-600 hover:bg-indigo-500 transition-colors duration-300 cursor-pointer w-full p-2 rounded text-white font-bold text-lg"
          />
        </Form>
      </div>
    </>
  );
};

export default Editproduct;
