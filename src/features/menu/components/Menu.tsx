import { useLoaderData } from "react-router";
import type { MenuType } from "../types/type";
import MenuItem from "./MenuItem";

function Menu() {
  const menu = useLoaderData<MenuType[]>();

  return (
    <ul className="px-2 divide-y divide-stone-200">
      {menu.map((pizza) => (
        <MenuItem pizza={pizza} key={pizza.id} />
      ))}
    </ul>
  );
}

export default Menu;
