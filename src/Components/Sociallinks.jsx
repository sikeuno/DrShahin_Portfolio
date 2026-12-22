import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdMailOutline } from "react-icons/md";
import { BsFillPersonLinesFill } from "react-icons/bs";

const Socialinks = () => {
  const links = [
    {
      id: 1,
      child: (
        <>
          LinkedIn <FaLinkedin size={30} />
        </>
      ),
      href: "https://www.linkedin.com/in/shahin-nazeeba-banu-1b7054175/",
      style: " rounded-tr-md",
    },

    {
      id: 3,
      child: (
        <>
          Mail <MdMailOutline size={30} />
        </>
      ),
      href: "mailto:shahinbanu500@gmail.com",
    },
    {
      id: 4,
      child: (
        <>
          Resume <BsFillPersonLinesFill size={30} />
        </>
      ),
      href: "",
      style: " rounded-br-md",
      download: true,
    },
  ];
  return (
    <div className=" hidden lg:flex flex-col top-[35%] left-0 fixed">
      <ul>
        {links.map(({ id, child, href, style, download }) => (
          <li
            key={id}
            className={`flex justify-center items-center w-40 h-14 px-4 -ml-25 hover:-ml-2.5 hover:rounded-md duration-300 bg-purple-500 ${style}`}
          >
            <a
              href={href}
              className="flex justify-between items-center w-full text-white"
              download={download}
              target="_blank"
              rel="noreferrer"
            >
              {child}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Socialinks;
