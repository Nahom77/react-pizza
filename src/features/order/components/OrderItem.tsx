import { formatCurrency } from "../../../utils/helpers";
import type { CartItemType } from "../../cart/types/type";

interface Props {
  item: CartItemType;
  isLoadingIngredients: boolean;
  ingredients: string[];
}

function OrderItem({ item, isLoadingIngredients, ingredients }: Props) {
  const { quantity, name, totalPrice } = item;

  return (
    <li className="space-y-1 py-3">
      <div className="flex justify-between items-center gap-4 text-sm">
        <p>
          <span className="font-bold">{quantity}&times;</span> {name}
        </p>
        <p className="font-bold">{formatCurrency(totalPrice)}</p>
      </div>
      <p className="text-stone500 text-sm italic capitalize">
        {isLoadingIngredients
          ? "Loading Ingredients..."
          : ingredients.join(", ")}
      </p>
    </li>
  );
}

export default OrderItem;
