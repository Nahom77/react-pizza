import { Outlet } from "react-router";
import CartOverview from "../features/cart/components/CartOverview";
import Header from "./Header";

function AppLayout() {
  return (
    <div>
      <Header />

      <main>
        <Outlet />
      </main>

      <CartOverview />
    </div>
  );
}
export default AppLayout;
