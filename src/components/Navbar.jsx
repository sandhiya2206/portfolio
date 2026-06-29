import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const menu = [
    "Home",
    "About",
    "Skills",
    "Experience",
    "Projects",
    "Contact",
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/20 border-b border-purple-700/30">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-5 md:px-8 py-4">

        <h1 className="text-2xl md:text-3xl font-bold text-purple-400">
          Sandhiya Palani
        </h1>

        <ul className="hidden md:flex gap-8">
          {menu.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="text-gray-300 hover:text-purple-400 duration-300"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes size={28} /> : <FaBars size={28} />}
        </button>
      </div>

     {open && (
  <div className="md:hidden bg-[#120722] px-5 py-4 border-t border-purple-700/30">
    {menu.map((item) => (
      <a
        key={item}
        href={`#${item.toLowerCase()}`}
        onClick={() => setOpen(false)}
        className="block py-3 text-gray-300 hover:text-purple-400"
      >
        {item}
      </a>
    ))}
  </div>
)}
    </nav>
  );
};

export default Navbar;