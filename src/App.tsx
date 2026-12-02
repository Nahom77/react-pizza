import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./ui/Home";
import Menu from "./features/menu/components/Menu";
import Cart from "./features/cart/components/Cart";
import CreateOrder from "./features/order/components/CreateOrder";
import Order from "./features/order/components/Order";
import AppLayout from "./ui/AppLayout";
import ErrorCmp from "./ui/Error";
import { loader as menuLoader } from "./features/menu/services/loader";
import { loader as orderLoader } from "./features/order/services/loader";
import {
  action as createOrderAction,
  updateOrderAction,
} from "./features/order/services/action";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <ErrorCmp />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/menu",
        element: <Menu />,
        loader: menuLoader,
        errorElement: <ErrorCmp />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/order/new",
        element: <CreateOrder />,
        action: createOrderAction,
      },
      {
        path: "/order/:orderId",
        element: <Order />,
        loader: orderLoader,
        errorElement: <ErrorCmp />,
        action: updateOrderAction,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}
export default App;
