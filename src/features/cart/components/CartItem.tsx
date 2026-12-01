import Button from "../../../ui/Button";
import { formatCurrency } from "../../../utils/helpers";
import type { CartItemType } from "../types/type";

interface Props {
  item: CartItemType;
}

function CartItem({ item }: Props) {
  const { pizzaId, name, quantity, totalPrice } = item;

  return (
    <li className="sm:flex sm:justify-between sm:items-center py-3">
      <p className="mb-1 sm:mb-0">
        {quantity}&times; {name}
      </p>
      <div className="flex justify-between items-center sm:gap-6">
        <p className="font-bold text-sm">{formatCurrency(totalPrice)}</p>
        <Button type="small">Delete</Button>
      </div>
    </li>
  );
}

export default CartItem;
