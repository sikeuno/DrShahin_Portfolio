import React from "react";
import { MdArrowForwardIos } from "react-icons/md";
import { Link } from "react-scroll";
import Hero from "../assets/Hero.jpeg";

const Home = () => {
  return (
    <div name="Home" className="pt-28 pb-20 bg-white">
      <div className="max-w-5xl mx-auto flex flex-col items-center justify-center px-4 md:flex-row">
        <div className="flex flex-col justify-center md:w-1/2">
          <h2 className="text-4xl font-bold sm:text-7xl text-purple-500">
            I'm an Assistant Professor of Commerce
          </h2>
          <p className="text-purple-400 py-4 max-w-md">
            I'm Shahin Nazeeba Banu, an accomplished Assistant Professor of
            Commerce with over 10 years of teaching and research experience.
            With expertise in Marketing Management, Accounting, Human Resource
            Management, and Consumer Behaviour, I am passionate about inspiring
            students, advancing academic research, and creating meaningful
            learning experiences. Ph.D. (Viva Voce Completed) | M.Phil. | M.Com.
            | 20+ Research Publications Explore my academic journey, research
            contributions, and teaching experiences!
          </p>
          <div>
            <Link
              to="portfolio"
              smooth
              duration={500}
              offset={-60}
              className="group text-white w-fit px-6 py-3 my-2 flex items-center rounded-md bg-linear-to-r from-purple-500 to-blue-800 cursor-pointer"
            >
              Portfolio
              <span className="group-hover:rotate-90 duration-300">
                <MdArrowForwardIos className="ml-1" />
              </span>
            </Link>
          </div>
        </div>
        <div className="md:w-1/2">
          <img
            src={Hero}
            alt="my profile"
            className="rounded-2xl mx-auto w-full"
            style={{ maxWidth: "100%", height: "auto" }}
          ></img>
        </div>
      </div>
    </div>
  );
};

export default Home;
