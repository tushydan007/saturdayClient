import { NavLink } from "react-router-dom";
import { Satellite, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/utils/jwt";

const Navbar = () => {
  const { isLoggedIn } = useAuth();

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50 h-16">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3">
        {/* ✅ Logo */}
        <NavLink to="/" className="flex items-center space-x-2">
          <Satellite className="h-6 w-6 text-blue-600" />
          <span className="font-bold text-lg">SatData</span>
        </NavLink>

        {/* ✅ Desktop NavLinks */}
        <div className="hidden md:flex space-x-16 items-center">
          <NavLink
            to="/satellite"
            className={({ isActive }) =>
              `hover:text-blue-600 ${
                isActive ? "text-blue-600 font-semibold" : ""
              }`
            }
          >
            Satellite Data
          </NavLink>
          <NavLink
            to="/geo"
            className={({ isActive }) =>
              `hover:text-blue-600 ${
                isActive ? "text-blue-600 font-semibold" : ""
              }`
            }
          >
            Geo Data
          </NavLink>
          <NavLink
            to="/drone"
            className={({ isActive }) =>
              `hover:text-blue-600 ${
                isActive ? "text-blue-600 font-semibold" : ""
              }`
            }
          >
            Drone Data
          </NavLink>
        </div>

        {/* Auth NavLinks */}
        <div className="hidden md:flex space-x-6 items-center">
          <NavLink
            to="/register"
            className={({ isActive }) =>
              `hover:text-blue-600 ${
                isActive ? "text-blue-600 font-semibold" : ""
              }`
            }
          >
            Register
          </NavLink>
          {isLoggedIn ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                localStorage.removeItem("token");
                window.location.reload();
              }}
            >
              Logout
            </Button>
          ) : (
            <Button asChild size="sm">
              <NavLink to="/login">Login</NavLink>
            </Button>
          )}
        </div>

        {/* ✅ Mobile Hamburger Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <div className="flex flex-col space-y-6 mt-6 p-10">
                <NavLink to="/satellite" className="hover:text-blue-600">
                  Satellite Data
                </NavLink>
                <NavLink to="/geo" className="hover:text-blue-600">
                  Geo Data
                </NavLink>
                <NavLink to="/drone" className="hover:text-blue-600">
                  Drone Data
                </NavLink>
                <hr />
                <NavLink to="/register" className="hover:text-blue-600">
                  Register
                </NavLink>
                {isLoggedIn ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      localStorage.removeItem("token");
                      window.location.reload();
                    }}
                  >
                    Logout
                  </Button>
                ) : (
                  <Button asChild size="sm">
                    <NavLink to="/login">Login</NavLink>
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
