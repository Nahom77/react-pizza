import { Link } from "react-router";
import SearchOrder from "../features/order/components/SearchOrder";
import Username from "../features/user/components/Username";

function Header() {
  return (
    <header className="flex justify-between items-center bg-yellow-400 px-4 sm:px-6 py-3 uppercase border-stone-200 border-b">
      <Link to="/" className="tracking-widest">
        Fast React Pizza Co.
      </Link>

      <SearchOrder />

      <Username />
    </header>
  );
}
export default Header;
