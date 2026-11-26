import { formatCurrency } from "../../../utils/helpers";
import type { CartItem } from "../../cart/types/type";

interface Props {
  item: CartItem;
  isLoadingIngredients: boolean;
  ingredients: string[];
}

function OrderItem({ item, isLoadingIngredients, ingredients }: Props) {
  const { quantity, name, totalPrice } = item;

  return (
    <li>
      <div>
        <p>
          <span>{quantity}&times;</span> {name}
        </p>
        <p>{formatCurrency(totalPrice)}</p>
      </div>
    </li>
  );
}

export default OrderItem;
