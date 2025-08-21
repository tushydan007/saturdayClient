import { NavLink } from "react-router-dom";

const CustomNavLink = ({ children }: { children: React.ReactNode }) => {
  return (
    <NavLink
      to="/geo"
      className={({ isActive }) =>
        `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
          isActive
            ? "text-blue-600 font-semibold border-b-2 border-blue-600"
            : "text-gray-700 hover:text-blue-500"
        }`
      }
    >
      {children}
    </NavLink>
  );
};

export default CustomNavLink;
