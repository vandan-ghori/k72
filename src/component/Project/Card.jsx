import React from "react";

const Card = (props) => {
  return (
    <>
      <div className="relative w-1/2 h-full hover:rounded-[50px] transition-all overflow-hidden ">
        <img className="h-full w-full object-cover" src={props.img1} alt="" />
        <div className="top-0 flex justify-center transition-all hover:opacity-100 opacity-0 items-center left-0 z-50 h-full w-full bg-black/10 absolute">
          <h2 className="text-white text-6xl p-3 pt-5 font-[font1] border-2 rounded-[50px] uppercase">
            view project
          </h2>
        </div>
      </div>

      <div className="relative w-1/2 h-full hover:rounded-[50px] transition-all overflow-hidden ">
        <img className="h-full w-full object-cover" src={props.img2} alt="" />
        <div className="top-0 flex justify-center transition-all hover:opacity-100 opacity-0 items-center left-0 z-50 h-full w-full bg-black/10 absolute">
          <h2 className="text-white text-6xl p-3 pt-5 font-[font1] border-2 rounded-[50px] uppercase">
            view project
          </h2>
        </div>
      </div>
    </>
  );
};

export default Card;
