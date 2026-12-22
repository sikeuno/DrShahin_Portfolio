import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-scroll";

function Navbar() {
  const [nav, setNav] = useState(false);
  const links = [
    {
      id: 1,
      name: "Home",
    },
    {
      id: 2,
      name: "About",
    },

    {
      id: 3,
      name: "Portfolio",
    },

    {
      id: 4,
      name: "Experience",
    },

    {
      id: 5,
      name: "Testimonial",
    },
    {
      id: 6,
      name: "Contact",
    },
  ];
  return (
    <div className="flex justify-between items-center px-4 w-full bg-white text-purple-500 h-10 fixed">
      <div className=" text-2xl momo-signature ml-2">Dr. Shahin</div>
      <div>
        <ul className=" hidden md:flex">
          {links.map(({ id, name }) => (
            <li
              key={id}
              className="px-4 cursor-pointer capitalize font-medium text-purple-500 hover:scale-105 duration-200"
            >
              <Link to={name} smooth duration={1000} offset={-60}>
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div
        onClick={() => setNav(!nav)}
        className="cursor-pointer pr-4 z-10 text-purple-500 md:hidden"
      >
        {nav ? <FaTimes size={30} /> : <FaBars size={30} />}
      </div>
      {nav && (
        <ul className=" flex flex-col items-center justify-center absolute top-0 left-0 w-full h-screen bg-linear-to-b from-white to-white text-purple-500 gap-3">
          {links.map(({ id, name }) => (
            <li
              key={id}
              className="px-4 py-6 cursor-pointer capitalize text-4xl"
            >
              <Link
                onClick={() => setNav(!nav)}
                to={name}
                smooth
                duration={500}
                offset={-60}
              >
                {name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Navbar;
