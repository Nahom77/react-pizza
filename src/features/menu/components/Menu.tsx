import { useLoaderData } from "react-router";
import type { MenuType } from "../types/type";
import MenuItem from "./MenuItem";

function Menu() {
  const menu = useLoaderData<MenuType[]>();
  console.log(menu);

  return (
    <ul>
      {menu.map((pizza) => (
        <MenuItem pizza={pizza} key={pizza.id} />
      ))}
    </ul>
  );
}

export default Menu;
