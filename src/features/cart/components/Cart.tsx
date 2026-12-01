import LinkButton from "../../../ui/LinkButton";
import Button from "../../../ui/Button";
import CartItem from "./CartItem";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../store";
import { clearCart, getCart } from "../store/cartSlice";
import EmptyCart from "./EmptyCart";

function Cart() {
  const username = useSelector((state: RootState) => state.user.username);
  const cart = useSelector(getCart);

  const dispatch = useDispatch();

  if (!cart.length) return <EmptyCart />;

  return (
    <div className="px-4 py-3">
      <LinkButton to="/menu">&larr; Back to menu</LinkButton>

      <h2 className="mt-7 font-semibold text-xl">Your cart, {username}</h2>

      <ul className="mt-3 border-stone-200 border-b divide-y divide-stone-200">
        {cart.map((item) => (
          <CartItem item={item} key={item.pizzaId} />
        ))}
      </ul>

      <div className="space-x-2 mt-6">
        <Button to="/order/new" type="primary">
          Order pizzas
        </Button>

        <Button type="secondary" onClick={() => dispatch(clearCart())}>
          Clear cart
        </Button>
        <button></button>
      </div>
    </div>
  );
}

export default Cart;
