import { Link } from "react-router";

function CartOverview() {
  return (
    <div className="flex justify-between items-center bg-stone-800 px-4 sm:px-6 py-4 text-stone-200 text-sm md:text-base uppercase">
      <p className="space-x-4 sm:space-x-6 font-semibold text-stone-300">
        <span>23 pizzas</span>
        <span>$23.45</span>
      </p>
      <Link to="/cart">Open cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;
