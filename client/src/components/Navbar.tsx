import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  console.log("NAVBAR user =", user);
console.log("LOCALSTORAGE user =", localStorage.getItem("user"));



  return (
    <nav
      className="
        sticky top-0 z-50 
        bg-gray-800/90 backdrop-blur-md 
        border-b border-gray-700 
        px-6 py-4 
        shadow-lg shadow-black/40
      "
    >
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-2xl font-semibold text-white tracking-wide">
          TaskFlow
        </h1>

        {/* User / Logout Section */}
        <div className="flex items-center gap-4">
          {user && (
            <>
              <span className="text-gray-300 font-medium">
                {user.username}
              </span>

              <button
                onClick={logout}
                className="
                  bg-red-600 hover:bg-red-700 
                  transition-all px-4 py-1.5 
                  rounded-md text-sm text-white 
                  shadow shadow-red-900/30
                "
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
