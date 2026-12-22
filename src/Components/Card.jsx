import React from "react";
import Rating from "@mui/material/Rating";
function Card({ name, role, college, rating, message, image }) {
  return (
    <div className="flex flex-col md:flex-row justify-between gap-4 w-full max-w-96 p-4 rounded-xl border-2 border-purple-500 shadow-md">
      <div className="flex justify-center md:justify-end order-1 md:order-2">
        <img
          className="h-20 w-20 rounded-full object-cover"
          src={image}
          alt={name}
        />
      </div>

      <div className="flex-1 order-2 md:order-1">
        <div className="text-purple-500">
          <h2 className="font-semibold text-xl">{name}</h2>
          <p className="text-purple-400">{role}</p>
          <p className="text-purple-400">{college}</p>
          <Rating name="read-only" value={rating} readOnly />
        </div>

        <p className="text-purple-500 text-sm mt-3 leading-relaxed">
          {message}
        </p>
      </div>
    </div>
  );
}

export default Card;
