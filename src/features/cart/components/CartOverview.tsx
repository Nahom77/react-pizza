import { useSelector } from "react-redux";
import { Link } from "react-router";
import { getTotalCartPrice, getTotalCartQuantity } from "../store/cartSlice";
import { formatCurrency } from "../../../utils/helpers";

function CartOverview() {
  const totalCartQuantity = useSelector(getTotalCartQuantity);
  const totalCartPrice = useSelector(getTotalCartPrice);

  if (!totalCartQuantity) return null;

  return (
    <div className="flex justify-between items-center bg-stone-800 px-4 sm:px-6 py-4 text-stone-200 text-sm md:text-base uppercase">
      <p className="space-x-4 sm:space-x-6 font-semibold text-stone-300">
        <span>{totalCartQuantity} pizzas</span>
        <span>{formatCurrency(totalCartPrice)}</span>
      </p>
      <Link to="/cart">Open cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;
