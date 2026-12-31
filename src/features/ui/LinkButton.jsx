import { Link, useNavigate } from "react-router-dom";

export default function LinkButton({ children, path }) {
  const navigateStyles =
    "text-sm text-blue-500 transition-all duration-200 hover:text-blue-900 hover:underline cursor-pointer";
  const navigate = useNavigate();

  if (path === "-1")
    return (
      <button className={navigateStyles} onClick={() => navigate(-1)}>
        {children}
      </button>
    );

  return (
    <Link className={navigateStyles} to={path}>
      {children}
    </Link>
  );
}
