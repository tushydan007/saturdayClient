// src/components/CustomNavLink.tsx
import { NavLink, type NavLinkProps } from "react-router-dom";

const CustomNavLink = ({ children, ...props }: NavLinkProps) => {
  return (
    <NavLink
      {...props}
      className={({ isActive }) =>
        `hover:text-blue-600 ${isActive ? "text-blue-600 font-semibold" : ""}`
      }
    >
      {children}
    </NavLink>
  );
};

export default CustomNavLink;
