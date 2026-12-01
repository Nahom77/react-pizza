import { useState } from "react";
import { useNavigate } from "react-router";

function SearchOrder() {
  const [query, setQuery] = useState("");

  const navigate = useNavigate();

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!query) return;

    navigate(`/order/${query}`);
    setQuery("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Search order #"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="bg-yellow-100 px-4 py-2 rounded-full focus:outline-none focus:ring focus:ring-yellow-500/50 w-28 sm:focus:w-72 sm:w-64 placeholder:text-stone-400 text-sm transition-all duration-300"
      />
    </form>
  );
}
export default SearchOrder;
