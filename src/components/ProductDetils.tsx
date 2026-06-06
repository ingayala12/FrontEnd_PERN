import {
  useFetcher,
  useNavigate,
  type ActionFunctionArgs,
} from "react-router-dom";
import type { ProductType } from "../types";
import { formatCurrency } from "../utils";
import { deleteProduct } from "../services/ProductService";

type productDetailsprops = {
  product: ProductType;
};

export const action = async ({ params }: ActionFunctionArgs) => {
  if (params.id) {
    return await deleteProduct(+params.id);
  }
};

const ProductDetils = ({ product }: productDetailsprops) => {
  const navigate = useNavigate();
  const fetcher = useFetcher();

  return (
    <>
      <tr className="border-b hover:bg-gray-100 text-center">
        <td className="px-6 py-4">{product.name}</td>
        <td className="px-6 py-4">{formatCurrency(product.price)}</td>
        <td>
          <div className="flex flex-col md:flex-row md:items-center md:gap-2 gap-1">
            <button
              onClick={() => navigate(`product/${product.id}/editar`)}
              className="bg-indigo-600 hover:bg-indigo-500 transition-colors duration-300 cursor-pointer text-white w-full rounded"
            >
              Editar
            </button>
            <fetcher.Form
              method="POST"
              action={`product/${product.id}/eliminar`}
              className="w-full"
              onSubmit={(e) => {
                if (!confirm("¿Deseas eliminar este producto?")) {
                  e.preventDefault();
                }
              }}
            >
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-500 transition-colors duration-300 cursor-pointer text-white w-full rounded"
              >
                Eliminar
              </button>
            </fetcher.Form>
          </div>
        </td>
      </tr>
    </>
  );
};

export default ProductDetils;
