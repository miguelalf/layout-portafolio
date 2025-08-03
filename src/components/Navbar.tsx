import { useState } from "react";
import { type To } from "react-router";

import { NavItem } from "./NavItem";

type navItem = {
  label: string;
  path: To;
};

export function Navbar() {
  const [active, setActive] = useState("");

  const navItems: navItem[] = [
    { label: "Home", path: "/home" },
    { label: "Works", path: "/works" },
    { label: "Contact", path: "/contact" },
  ];

  function handleActive(item: string) {
    setActive(item);
  }

  return (
    <nav className="h-full flex items-center justify-center">
      <ul className="flex flex-row">
        {navItems.map((item) => (
          <NavItem
            key={item + crypto.randomUUID()}
            label={item.label}
            path={item.path}
            active={active}
            onClick={handleActive}
          />
        ))}
      </ul>
    </nav>
  );
}
