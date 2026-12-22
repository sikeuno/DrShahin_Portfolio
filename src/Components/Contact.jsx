import React from "react";

const Conatct = () => {
  return (
    <div name="Contact" className="w-full  bg-white p-4 text-purple-500">
      <div className="flex flex-col p-4 justify-center max-w-5xl mx-auto h-full">
        <div className="pb-8">
          <p className="text-4xl font-bold border-b-4 border-purple-200 p-2 inline">
            Contact
          </p>
          <p className=" py-6"> Submit the form to get in touch with me</p>
        </div>
        <div className=" flex justify-center items-center">
          <form
            action="https://forminit.com/f/1b5y5fws6yh"
            method="POST"
            className=" flex flex-col w-full md:w-1/2"
          >
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              className="p-2 bg-transparent border-2 rounded-md text-purple-500  focus:outline-none"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="p-2  my-4 bg-transparent border-2 rounded-md text-purple-500  focus:outline-none"
              required
            />
            <textarea
              name="message"
              rows="10"
              placeholder="Enter your message"
              className="p-2 bg-transparent border-2 rounded-md text-purple-500 focus:outline-none"
              required
            ></textarea>
            <button className="text-white bg-linear-to-b from-purple-400 to-blue-800 px-4 py-3 my-8 mx-auto flex items-center rounded-md hover:scale-110 duration-300">
              Let's talk
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Conatct;
