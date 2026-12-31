import { useSelector } from "react-redux";

export default function UserName() {
  const username = useSelector((state) => state.user.username);
  return username ? (
    <p className="hidden text-lg font-semibold text-stone-800 capitalize md:block">
      {username}
    </p>
  ) : (
    ""
  );
}
