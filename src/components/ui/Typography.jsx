import React from "react";
import { NavLink } from "react-router-dom";

const Button = (props) => {
  return (
    <>
      <NavLink
        to={props.to}
        className={`block font-medium px-6 py-3 rounded-3xl ${props.className}`}
      >
        {props.content}
      </NavLink>
    </>
  );
};

export { Button };
