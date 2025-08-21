import { Link } from "react-router-dom";
import { Satellite, Menu } from "lucide-react";
import CustomNavLink from "./CustomNavLink";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { getToken, removeToken, useAuth } from "@/utils/jwt";
import UserAvatar from "./Avatar";
import { useRef } from "react";

const Navbar = () => {
  const { isLoggedIn } = useAuth();
  const token = getToken();

  const mapRef = useRef<L.Map | null>(null);

  const locateMe = () => {
    const map = mapRef.current;
    if (!map) return;
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        map.flyTo([latitude, longitude], 18);
        // marker
        const marker = window.L.marker([latitude, longitude]).bindPopup(
          "You are here"
        );
        marker.addTo(map).openPopup();
      },
      () => {
        // graceful fail
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50 h-16">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3">
        {/* ✅ Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <Satellite className="h-6 w-6 text-blue-600" />
          <span className="font-bold text-lg">SatData</span>
        </Link>

        {/* ✅ Desktop CustomNavLinks */}
        <div className="hidden md:flex space-x-16 items-center">
          <CustomNavLink to="/satellite">Satellite Data</CustomNavLink>
          <CustomNavLink to="/geo">Geo Data</CustomNavLink>
          <CustomNavLink to="/drone">Drone Data</CustomNavLink>
        </div>

        {/* Auth CustomNavLinks */}
        <div className="hidden md:flex space-x-16 items-center">
          <div>
            <Button
              onClick={locateMe}
              variant={"outline"}
              className="text-white text-sm rounded-md px-2 py-1.5 hover:bg-blue-400 cursor-pointer"
            >
              📍
            </Button>
          </div>
          <div className="flex items-center justify-between space-x-4">
            <div>
              {!token && <CustomNavLink to="/register">Register</CustomNavLink>}
              {token && <UserAvatar />}
            </div>

            {isLoggedIn ? (
              <Button
                variant="outline"
                className="cursor-pointer"
                size="sm"
                onClick={() => {
                  removeToken();
                  window.location.reload();
                }}
              >
                Logout
              </Button>
            ) : (
              <Button asChild size="sm">
                <CustomNavLink to="/login">Login</CustomNavLink>
              </Button>
            )}
          </div>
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
                <CustomNavLink to="/satellite" className="hover:text-blue-600">
                  Satellite Data
                </CustomNavLink>
                <CustomNavLink to="/geo" className="hover:text-blue-600">
                  Geo Data
                </CustomNavLink>
                <CustomNavLink to="/drone" className="hover:text-blue-600">
                  Drone Data
                </CustomNavLink>
                <hr />
                <CustomNavLink to="/register" className="hover:text-blue-600">
                  Register
                </CustomNavLink>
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
                    <CustomNavLink to="/login">Login</CustomNavLink>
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
