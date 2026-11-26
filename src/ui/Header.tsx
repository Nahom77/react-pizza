import { Link } from "react-router";
import SearchOrder from "../features/order/components/SearchOrder";

function Header() {
  return (
    <header>
      <Link to="/">Fast React Pizza Co.</Link>

      <SearchOrder />
    </header>
  );
}
export default Header;
