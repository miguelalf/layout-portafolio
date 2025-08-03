import { Link, type To } from "react-router";

type paramsNavItem = {
  label: string;
  path: To;
  active: string;
  onClick: (a: string) => void;
};

export function NavItem({ label, active, path, onClick }: paramsNavItem) {
  return (
    <li onClick={() => onClick(label)}>
      <Link
        to={path}
        className={`cursor-pointer border-b-4 border-t-4 border-gray-800 px-6 py-2 hover:border-b-lime-600 ${
          active == label ? "border-b-lime-600" : ""
        }`}
      >
        {label}
      </Link>
    </li>
  );
}
