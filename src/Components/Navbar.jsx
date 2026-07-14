import "../index.css"
import {Link} from "react-router-dom"


function Navbar() {
  return (
    <nav className="bg-indigo-600 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
        
        {/* Logo & Title */}
        <h1 className="text-2xl font-bold text-white">
          🎓 Students List
        </h1>

        {/* Navigation Links */}
        <div className="flex gap-6">
          <Link
            to="/"
            className="text-white font-medium hover:text-yellow-300 transition duration-300">
            Students List
          </Link>

          <Link
            to="/favstudent"
            className="text-white font-medium hover:text-yellow-300 transition duration-300">
            Favorite Students
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;