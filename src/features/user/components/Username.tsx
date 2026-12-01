import { useSelector } from "react-redux";
import type { RootState } from "../../../store";

function Username() {
  const username = useSelector((state: RootState) => state.user.username);

  if (!username) return null;

  return (
    <div className="hidden md:block font-semibold text-sm">{username}</div>
  );
}
export default Username;
