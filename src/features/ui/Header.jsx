import { Link } from "react-router-dom";
import SearchOrder from "../order/SearchOrder";
import UserName from "../users/UserName";

export default function Header() {
  return (
    <header className="flex items-center justify-between bg-yellow-400 px-4 py-3.5">
      <Link to="/" className="mr-1.5 tracking-widest uppercase md:text-xl">
        Fast React Pizza Co.
      </Link>
      <SearchOrder />
      <UserName />
    </header>
  );
}
