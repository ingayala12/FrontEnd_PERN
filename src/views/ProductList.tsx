import { Link, useLoaderData } from "react-router-dom";
import { getProducts } from "../services/ProductService";
import type { ProductType } from "../types";
import ProductDetils from "../components/ProductDetils";
import { useMemo } from "react";

export const loader = async () => {
  return await getProducts();
};

const ProductList = () => {
  const data = useLoaderData() as ProductType[];

  const hasProduct = useMemo(() => data.length > 0, [data]);

  return (
    <>
      <div className="mx-5 bg-white p-10 rounded-lg shadow-md">
        <div className="md:flex justify-between items-center">
          <h2 className="text-4xl font-bold text-gray-700 mb-5 md:mb-0">
            {hasProduct ? "Lista de Productos" : "No hay producto"}
          </h2>
          <Link
            to={"nuevo/producto"}
            className="bg-indigo-600 hover:bg-indigo-500 transition-colors duration-300 cursor-pointer px-5 py-2 rounded text-white font-bold"
          >
            Nuevo Producto
          </Link>
        </div>
        {hasProduct && (
          <table className="w-full mt-8 border border-gray-300 rounded-lg overflow-hidden shadow-md">
            <thead className="bg-slate-800 text-white">
              <tr>
                <th className="px-6 py-3">Nombre</th>
                <th className="px-6 py-3">Precio</th>
                <th className="px-6 py-3">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {data.map((product) => (
                <ProductDetils key={product.id} product={product} />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};

export default ProductList;
