import { createBrowserRouter } from "react-router-dom";
import Layout from "./layouts/Layout";
import ProductForm, { action as newProductAction } from "./views/ProductForm";
import ProductList, { loader as productLoaderList } from "./views/ProductList";
import Editproduct, {
  action as editProductAction,
  loader as updateLoaderAction,
} from "./views/EditProduct";
import { action as deleteProductAction } from "./components/ProductDetils";


const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: ProductList, loader: productLoaderList },
      {
        path: "nuevo/producto",
        Component: ProductForm,
        action: newProductAction,
      },
      {
        path: "product/:id/editar",
        Component: Editproduct,
        action: editProductAction,
        loader: updateLoaderAction,
      },
      {
        path: "product/:id/eliminar",
        action: deleteProductAction,
      },
    ],
  },
]);

export default router;
