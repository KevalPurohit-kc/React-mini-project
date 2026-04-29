import React from "react";

export default function image(props) {
  return (
    <div className="flex justify-between items-center mr-16">
      <div className="flex h-120 w-60 bg-gray-400 rounded-lg">
        <img
          src={props.img}
          alt="target audience"
          className="h-auto w-60 object-cover rounded-lg brightness-50"
        />
        <div className="absolute w-10 h-10 rounded-full bg-white text-black font-bold m-2 flex items-center justify-center">
          {props.num}
        </div>
        <div className="absolute text-white text-lg font-bold m-2 mt-58 ml-5">
          Prime customers,<br />that have access <br /> to banking credit <br />and are satisfied <br /> with the current <br /> product
      <div className="absolute text-white font-bold w-35 h-10 bg-blue-500 rounded-full mt-5 flex items-center justify-center">
      <button className="">
        {props.buttonText}
      </button>
      </div>
      <div className="absolute text-white ml-40 w-10 h-10 bg-blue-500 rounded-full mt-5 flex items-center justify-center">
      <i className="ri-arrow-right-line"></i>
      </div>
        </div>
      </div>
     
    </div>
  );
}
