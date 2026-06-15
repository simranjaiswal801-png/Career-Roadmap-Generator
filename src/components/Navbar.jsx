import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    window.location.reload();
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-md border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-extrabold text-blue-600 hover:scale-110 transition duration-300"
        >
          CareerMap
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-8 font-medium">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `nav-link transition duration-300 hover:text-blue-600 ${
                isActive
                  ? "text-blue-600 font-semibold"
                  : "text-gray-700"
              }`
            }
          >
            Home
          </NavLink>

          <a
            href="#roadmaps"
            className="nav-link transition duration-300 hover:text-blue-600 text-gray-700"
          >
            Roadmaps
          </a>

          <NavLink
            to="/progress"
            className={({ isActive }) =>
              `nav-link transition duration-300 hover:text-blue-600 ${
                isActive
                  ? "text-blue-600 font-semibold"
                  : "text-gray-700"
              }`
            }
          >
            Progress
          </NavLink>

          {/* Login / User Section */}

          {isLoggedIn ? (
            <div className="flex items-center gap-4">

              {/* Avatar */}
             <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold shadow-md hover:scale-110 transition duration-300 cursor-pointer">
  {user?.name?.charAt(0)?.toUpperCase() || "U"}
</div>

              {/* Username */}
              <span className="font-semibold text-gray-700">
                Hi, {user?.name || "User"} 👋
              </span>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 hover:scale-105 transition duration-300 shadow-md"
              >
                Logout
              </button>

            </div>
          ) : (
            <div className="flex gap-3">

              <Link
                to="/login"
                className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 hover:scale-105 transition duration-300 shadow-md"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="border border-blue-600 text-blue-600 px-5 py-2 rounded-xl hover:bg-blue-50 hover:scale-105 transition duration-300"
              >
                Signup
              </Link>

            </div>
          )}

        </div>

      </div>
    </nav>
  );
};

export default Navbar;